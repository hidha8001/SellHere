import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { FaqItem, FAQS } from '../data/content';

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Buying',
  'Inspection',
  'Financing',
  'Demo Site',
];

export default function FaqPage() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="animate-fade-up min-h-[calc(100vh-4rem)] bg-[#E9DDF5]">
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[#967238]">Help &amp; guidance</p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Clear answers about browsing vehicles, EMI calculations, local browser storage, and
            this static demo storefront.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="FAQ categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] border px-3.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'border-[#0B192C] bg-[#0B192C] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <label htmlFor="faq-search" className="sr-only">
              Search FAQ
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="min-h-[40px] w-full border border-slate-300 bg-white pl-9 pr-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 border border-slate-200 bg-white divide-y divide-slate-200">
          {filteredFaqs.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-600">
              No questions match your search. Clear your filter to browse all answers.
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F7F8FA]"
                  >
                    <div>
                      <span className="text-xs font-medium text-[#967238]">{item.category}</span>
                      <span className="mt-1 block text-base font-semibold text-[#0B192C]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B192C]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#0B192C]">Still have a question?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Try our contact demo form or explore the vehicle catalog.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844] whitespace-nowrap"
          >
            Contact page
          </Link>
        </div>
      </div>
    </div>
  );
}
