'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import { input } from './ui';

export default function DoctorCombobox({ doctors = [], resetTrigger = null }) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(doctors[0]?.id || '');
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

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === selectedId),
    [doctors, selectedId]
  );

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter((d) => {
      const name = (d.name || '').toLowerCase();
      const specialty = (d.specialty || '').toLowerCase();
      const hospital = (d.hospital || '').toLowerCase();
      const location = (d.location || '').toLowerCase();
      const full = (d.hospitalFull || '').toLowerCase();
      return (
        name.includes(q) ||
        specialty.includes(q) ||
        hospital.includes(q) ||
        location.includes(q) ||
        full.includes(q)
      );
    });
  }, [doctors, query]);

  function handleSelect(id) {
    setSelectedId(id);
    setOpen(false);
    setQuery('');
  }

  return (
    <div className="relative" ref={containerRef}>
      <input type="hidden" name="doctor_id" value={selectedId} />

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`${input} flex items-center justify-between text-left text-sm cursor-pointer min-h-[46px]`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <div className="min-w-0 flex-1 truncate">
          {selectedDoctor ? (
            <div className="leading-tight">
              <div className="font-semibold text-slate-900 truncate">
                🩺 {selectedDoctor.name}{' '}
                <span className="text-xs font-normal text-slate-500">
                  · {selectedDoctor.specialty}
                </span>
              </div>
              <div className="text-[11px] text-teal-700 truncate">
                🏥 {selectedDoctor.hospitalFull || selectedDoctor.hospital}
              </div>
            </div>
          ) : (
            <span className="text-slate-400">Select a doctor by name or hospital…</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 ml-2 text-slate-400 shrink-0">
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
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl ring-1 ring-black/5 animate-fade-up">
          {/* Search bar inside dropdown */}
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
              placeholder="Search by doctor name, hospital, specialty (e.g. Altaf, AIIMS, ENT)..."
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

          {/* Doctors scrollable / draggable list */}
          <div className="max-h-64 overflow-y-auto scroll-thin divide-y divide-slate-100">
            {filteredDoctors.map((d) => {
              const isSelected = selectedId === d.id;
              return (
                <div
                  key={d.id}
                  onClick={() => handleSelect(d.id)}
                  className={`flex flex-col gap-1 rounded-xl px-3 py-2.5 cursor-pointer transition ${
                    isSelected ? 'bg-teal-50/90 text-teal-950' : 'hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs flex items-center gap-1.5 text-slate-900">
                      <span>🩺</span>
                      <span>{d.name}</span>
                    </span>
                    <span className="inline-flex items-center rounded-full bg-teal-100/80 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                      {d.specialty}
                    </span>
                  </div>

                  {/* Hospital name written below the doctor's name */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pl-5">
                    <span className="truncate">
                      🏥 <span className="font-medium text-slate-700">{d.hospital}</span>
                      {d.location && <span className="text-slate-400"> ({d.location})</span>}
                    </span>
                    {isSelected && <span className="text-teal-600 font-bold text-xs ml-2">✓</span>}
                  </div>
                </div>
              );
            })}

            {filteredDoctors.length === 0 && (
              <div className="py-6 text-center text-xs text-slate-400">
                No doctors or hospitals found matching &ldquo;{query}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
