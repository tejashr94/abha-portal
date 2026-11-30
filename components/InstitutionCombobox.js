'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import { input } from './ui';

const typeIcons = {
  Hospital: '🏥',
  Pharmacy: '💊',
  Laboratory: '🧪',
  Authority: '🏛️',
};

export default function InstitutionCombobox({ insts = [], resetTrigger = null }) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (resetTrigger) {
      setSelectedId('');
      setQuery('');
      setOpen(false);
    }
  }, [resetTrigger]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [open]);

  const selectedInst = useMemo(
    () => insts.find((i) => i.id === selectedId),
    [insts, selectedId]
  );

  const filteredInsts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return insts;
    return insts.filter((i) => {
      const name = (i.name || '').toLowerCase();
      const city = (i.city || '').toLowerCase();
      const state = (i.state || '').toLowerCase();
      const type = (i.type || '').toLowerCase();
      const label = (i.label || '').toLowerCase();
      return (
        name.includes(q) ||
        city.includes(q) ||
        state.includes(q) ||
        type.includes(q) ||
        label.includes(q)
      );
    });
  }, [insts, query]);

  function handleSelect(id) {
    setSelectedId(id);
    setOpen(false);
    setQuery('');
  }

  return (
    <div className="relative" ref={containerRef}>
      <input type="hidden" name="institution_id" value={selectedId} />

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`${input} flex items-center justify-between text-left text-sm cursor-pointer`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={`truncate ${selectedInst ? 'font-medium text-slate-900' : 'text-slate-500'}`}>
          {selectedInst ? (
            <span className="flex items-center gap-1.5">
              <span>{typeIcons[selectedInst.type] || '🏥'}</span>
              <span>{selectedInst.label || selectedInst.name}</span>
            </span>
          ) : (
            '— none (patient) —'
          )}
        </span>
        <div className="flex items-center gap-1 ml-2 text-slate-400 shrink-0">
          {selectedId && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId('');
              }}
              className="hover:text-rose-600 px-1 text-xs"
              title="Clear selection"
            >
              ✕
            </span>
          )}
          <span className="text-xs">{open ? '▲' : '▼'}</span>
        </div>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-fade-up">
          <div className="relative mb-2">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
              }}
              placeholder="Type to search city, name, type (e.g. gh, kota, lab)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-7 text-xs outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          <div className="max-h-60 overflow-y-auto scroll-thin divide-y divide-slate-100">
            <div
              onClick={() => handleSelect('')}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs cursor-pointer transition ${
                selectedId === '' ? 'bg-teal-50 text-teal-800 font-semibold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>— none (patient) —</span>
              {selectedId === '' && <span className="text-teal-600 font-bold">✓</span>}
            </div>

            {filteredInsts.map((i) => {
              const isSelected = selectedId === i.id;
              const location = [i.city, i.state].filter(Boolean).join(', ');
              return (
                <div
                  key={i.id}
                  onClick={() => handleSelect(i.id)}
                  className={`flex flex-col gap-0.5 rounded-xl px-3 py-2 cursor-pointer transition ${
                    isSelected ? 'bg-teal-50 text-teal-900' : 'hover:bg-teal-50/60 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs flex items-center gap-1.5">
                      <span>{typeIcons[i.type] || '🏥'}</span>
                      <span>{i.name}</span>
                    </span>
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      {i.type}
                    </span>
                  </div>
                  {location && (
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pl-5">
                      <span>📍 {location}</span>
                      {isSelected && <span className="text-teal-600 font-bold text-xs">✓</span>}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredInsts.length === 0 && (
              <div className="py-6 text-center text-xs text-slate-400">
                No matching institutions found for &ldquo;{query}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
