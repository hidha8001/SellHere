import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getVehicleById } from '../data/vehicles';

const STORAGE_KEYS = {
  wishlist: 'sellhere_wishlist_v1',
  enquiryCart: 'sellhere_enquiry_cart_v1',
  compareList: 'sellhere_compare_v1',
};

const MAX_COMPARE = 3;

function readIdArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && Boolean(getVehicleById(id)));
  } catch {
    return [];
  }
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  wishlist: string[];
  enquiryCart: string[];
  compareList: string[];
  maxCompare: number;
  toast: ToastMessage | null;
  dismissToast: () => void;
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (id: string) => void;
  clearWishlist: () => void;
  isInCart: (id: string) => boolean;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  toggleCart: (id: string) => void;
  clearCart: () => void;
  isCompared: (id: string) => boolean;
  toggleCompare: (id: string) => { added: boolean; limitReached?: boolean };
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>(() => readIdArray(STORAGE_KEYS.wishlist));
  const [enquiryCart, setEnquiryCart] = useState<string[]>(() => readIdArray(STORAGE_KEYS.enquiryCart));
  const [compareList, setCompareList] = useState<string[]>(() =>
    readIdArray(STORAGE_KEYS.compareList).slice(0, MAX_COMPARE)
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiryCart, JSON.stringify(enquiryCart));
    } catch {
      // Ignore storage errors
    }
  }, [enquiryCart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.compareList, JSON.stringify(compareList));
    } catch {
      // Ignore storage errors
    }
  }, [compareList]);

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const toggleWishlist = useCallback(
    (id: string) => {
      const vehicle = getVehicleById(id);
      setWishlist((prev) => {
        if (prev.includes(id)) {
          showToast(vehicle ? `Removed ${vehicle.name} from wishlist.` : 'Removed from wishlist.');
          return prev.filter((item) => item !== id);
        }
        showToast(vehicle ? `Saved ${vehicle.name} to wishlist.` : 'Saved to wishlist.');
        return [id, ...prev];
      });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast('Wishlist cleared.');
  }, [showToast]);

  const isInCart = useCallback((id: string) => enquiryCart.includes(id), [enquiryCart]);

  const addToCart = useCallback(
    (id: string) => {
      const vehicle = getVehicleById(id);
      setEnquiryCart((prev) => {
        if (prev.includes(id)) {
          showToast(vehicle ? `${vehicle.name} is already in your enquiry cart.` : 'Already in enquiry cart.');
          return prev;
        }
        showToast(vehicle ? `Added ${vehicle.name} to enquiry cart.` : 'Added to enquiry cart.');
        return [id, ...prev];
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (id: string) => {
      const vehicle = getVehicleById(id);
      setEnquiryCart((prev) => prev.filter((item) => item !== id));
      showToast(vehicle ? `Removed ${vehicle.name} from enquiry cart.` : 'Removed from enquiry cart.');
    },
    [showToast]
  );

  const toggleCart = useCallback(
    (id: string) => {
      const vehicle = getVehicleById(id);
      setEnquiryCart((prev) => {
        if (prev.includes(id)) {
          showToast(vehicle ? `Removed ${vehicle.name} from enquiry cart.` : 'Removed from enquiry cart.');
          return prev.filter((item) => item !== id);
        }
        showToast(vehicle ? `Added ${vehicle.name} to enquiry cart.` : 'Added to enquiry cart.');
        return [id, ...prev];
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setEnquiryCart([]);
    showToast('Enquiry cart cleared.');
  }, [showToast]);

  const isCompared = useCallback((id: string) => compareList.includes(id), [compareList]);

  const toggleCompare = useCallback(
    (id: string): { added: boolean; limitReached?: boolean } => {
      const vehicle = getVehicleById(id);
      if (compareList.includes(id)) {
        setCompareList((prev) => prev.filter((item) => item !== id));
        showToast(vehicle ? `Removed ${vehicle.name} from compare.` : 'Removed from compare.');
        return { added: false };
      }
      if (compareList.length >= MAX_COMPARE) {
        showToast(`You can compare up to ${MAX_COMPARE} vehicles at once.`);
        return { added: false, limitReached: true };
      }
      setCompareList((prev) => [...prev, id]);
      showToast(vehicle ? `Added ${vehicle.name} to compare.` : 'Added to compare.');
      return { added: true };
    },
    [compareList, showToast]
  );

  const removeFromCompare = useCallback(
    (id: string) => {
      const vehicle = getVehicleById(id);
      setCompareList((prev) => prev.filter((item) => item !== id));
      showToast(vehicle ? `Removed ${vehicle.name} from compare.` : 'Removed from compare.');
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareList([]);
    showToast('Comparison cleared.');
  }, [showToast]);

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        enquiryCart,
        compareList,
        maxCompare: MAX_COMPARE,
        toast,
        dismissToast,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        isInCart,
        addToCart,
        removeFromCart,
        toggleCart,
        clearCart,
        isCompared,
        toggleCompare,
        removeFromCompare,
        clearCompare,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
