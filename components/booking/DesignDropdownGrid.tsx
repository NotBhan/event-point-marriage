'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Ruler } from 'lucide-react';
import type { DesignOption } from '@/data/eventData';

export interface DesignParentItem {
  id: string;
  name: string;
  description: string;
  dimensions: string;
  image?: string;
  options: DesignOption[];
}

interface DesignDropdownGridProps {
  items: DesignParentItem[];
  kind: 'mandap' | 'stage';
  mode: 'select' | 'browse';
  selectedOptionId?: string;
  onSelectOption?: (parentId: string, optionId: string) => void;
}

export default function DesignDropdownGrid({
  items,
  kind,
  mode,
  selectedOptionId,
  onSelectOption,
}: DesignDropdownGridProps) {
  const initialExpanded = (() => {
    if (selectedOptionId) {
      const owner = items.find(
        (p) => p.id === selectedOptionId || p.options.some((o) => o.id === selectedOptionId)
      );
      if (owner) return owner.id;
    }
    return items[0]?.id ?? null;
  })();

  const [expandedId, setExpandedId] = useState<string | null>(initialExpanded);

  const toggleParent = (parentId: string) => {
    setExpandedId((prev) => (prev === parentId ? null : parentId));
  };

  return (
    <div className="space-y-3">
      {items.map((parent) => {
        const isExpanded = expandedId === parent.id;
        const selectedChild = parent.options.find((o) => o.id === selectedOptionId);
        const hasSelectedChild = Boolean(selectedChild);

        return (
          <div
            key={parent.id}
            data-parent-id={parent.id}
            className={`rounded-2xl border-2 transition-colors overflow-hidden ${
              hasSelectedChild
                ? 'bg-royal-maroon/55 border-[#6B1D2F] shadow-sm'
                : 'bg-card-surface border-antique-gold/35 hover:border-antique-gold/70'
            }`}
          >
            {/* Parent Card Header (Click to Expand/Collapse) */}
            <button
              type="button"
              onClick={() => toggleParent(parent.id)}
              aria-expanded={isExpanded}
              className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-royal-maroon border border-antique-gold/30">
                  <Image
                    src={parent.image || '/images/mandap/gallery-1.webp'}
                    alt={parent.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#3B121D] leading-tight">
                      {parent.name}
                    </h4>
                    {hasSelectedChild && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#6B1D2F] text-[#FAF6F0] text-[10px] font-body font-bold">
                        <CheckCircle2 className="w-3 h-3 text-[#E5C98B]" />
                        <span>Selected</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-body text-muted-cream">
                    <span className="inline-flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-[#6B1D2F]" />
                      {parent.dimensions}
                    </span>
                    <span>·</span>
                    <span>{parent.options.length} available options</span>
                  </div>
                  {mode === 'browse' && (
                    <p className="text-xs font-body text-muted-cream line-clamp-2 hidden sm:block">
                      {parent.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-1.5 text-xs font-body font-bold text-[#6B1D2F]">
                <span className="hidden sm:inline">{isExpanded ? 'Hide Options' : 'View Options'}</span>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            {/* Nested Expandable Sub-Options */}
            {isExpanded && (
              <div className="px-4 pb-4 pt-3 border-t border-antique-gold/25 bg-deep-plum/60 space-y-2.5">
                <div className="text-[10px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
                  Available Options
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {parent.options.map((opt) => {
                    const isOptSelected = selectedOptionId === opt.id;
                    return (
                      <div
                        key={opt.id}
                        data-option-id={opt.id}
                        className={`rounded-xl border-2 p-3 flex flex-col justify-between gap-2.5 transition-all ${
                          isOptSelected
                            ? 'bg-card-surface border-[#6B1D2F] ring-2 ring-[#C6A76D]/50 shadow-sm'
                            : 'bg-card-surface border-antique-gold/30 hover:border-antique-gold/70'
                        }`}
                      >
                        <div>
                          <div className="relative h-28 w-full rounded-lg overflow-hidden bg-royal-maroon mb-2.5">
                            <Image
                              src={opt.image}
                              alt={opt.name}
                              fill
                              sizes="(max-width: 640px) 100vw, 240px"
                              className="object-cover"
                            />
                            {isOptSelected && (
                              <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#6B1D2F] text-[#FAF6F0] flex items-center justify-center shadow">
                                <CheckCircle2 className="w-4 h-4 text-[#E5C98B]" />
                              </span>
                            )}
                          </div>
                          <div className="font-display text-base font-bold text-[#3B121D] leading-snug">
                            {opt.name}
                          </div>
                          <p className="font-body text-[11px] text-muted-cream mt-1 leading-relaxed">
                            {opt.description}
                          </p>
                        </div>

                        {mode === 'select' ? (
                          <button
                            type="button"
                            onClick={() => onSelectOption?.(parent.id, opt.id)}
                            className={`w-full py-2 px-3 rounded-lg text-xs font-body font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                              isOptSelected
                                ? 'bg-[#6B1D2F] text-[#FAF6F0]'
                                : 'bg-royal-maroon hover:bg-[#6B1D2F] text-warm-cream hover:text-[#FAF6F0]'
                            }`}
                          >
                            {isOptSelected ? 'Selected' : 'Select Option'}
                          </button>
                        ) : (
                          <Link
                            href={`/booking?${kind}=${opt.id}`}
                            className="w-full py-2 px-3 rounded-lg bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] text-xs font-body font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <span>Select &amp; Book</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#E5C98B]" />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
