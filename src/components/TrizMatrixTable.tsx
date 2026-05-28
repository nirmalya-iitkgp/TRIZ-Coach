/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ENGINEERING_PARAMETERS, INVENTIVE_PRINCIPLES, getContradictionPrinciples } from "../data/trizData";
import { Search, ChevronDown, ChevronUp, BookOpen, AlertCircle } from "lucide-react";

export function TrizMatrixTable() {
  const [improveId, setImproveId] = useState<number>(9); // Default Speed
  const [worsenId, setWorsenId] = useState<number>(36); // Default Complexity
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Suggested principles at intersection
  const activePrinciples = getContradictionPrinciples(improveId, worsenId);

  const filteredParams = ENGINEERING_PARAMETERS.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="border-2 border-ink rounded-none bg-bg/50 overflow-hidden shadow-[3px_3px_0px_0px_rgba(30,64,175,1)]" id="triz-matrix-explorer">
      {/* Header Accordion */}
      <button
        id="btn-toggle-matrix-explorer"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex justify-between items-center text-left hover:bg-bg transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-ink" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-ink font-mono block">
              Classical 39x39 Contradiction Matrix Dictionary
            </span>
          </div>
        </div>
        <div>
          {isOpen ? <ChevronUp className="w-4 h-4 text-ink" /> : <ChevronDown className="w-4 h-4 text-ink" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 border-t-2 border-ink bg-white space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left selector */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-ink uppercase font-bold block">
                Improving Parameter (A)
              </span>
              <div className="flex gap-2">
                <select
                  id="select-matrix-improve"
                  value={improveId}
                  onChange={(e) => setImproveId(Number(e.target.value))}
                  className="w-full bg-white border border-ink rounded-none p-2 text-xs text-ink font-mono focus:outline-none"
                >
                  {ENGINEERING_PARAMETERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.id} - {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[10px] text-ink/65 italic font-mono">
                {ENGINEERING_PARAMETERS.find((p) => p.id === improveId)?.description}
              </p>
            </div>

            {/* Right selector */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-ink uppercase font-bold block">
                Worsening Parameter (B)
              </span>
              <div className="flex gap-2">
                <select
                  id="select-matrix-worsen"
                  value={worsenId}
                  onChange={(e) => setWorsenId(Number(e.target.value))}
                  className="w-full bg-white border border-ink rounded-none p-2 text-xs text-ink font-mono focus:outline-none"
                >
                  {ENGINEERING_PARAMETERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.id} - {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[10px] text-ink/65 italic font-mono">
                {ENGINEERING_PARAMETERS.find((p) => p.id === worsenId)?.description}
              </p>
            </div>
          </div>

          {/* Result Intersect */}
          <div className="border border-ink rounded-none bg-bg p-4 space-y-3 text-left">
            <span className="text-[10px] font-mono uppercase tracking-widest text-ink/65 block">
              Intersection Point: [#{improveId}] vs. [#{worsenId}]
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activePrinciples.map((pId) => {
                const princ = INVENTIVE_PRINCIPLES[pId];
                if (!princ) return null;
                return (
                  <div key={pId} className="p-3 border border-ink/20 bg-white rounded-none space-y-1.5 shadow-[1px_1px_0px_0px_rgba(30,64,175,0.1)]">
                    <span className="text-[9px] font-mono bg-ink text-bg px-1.5 py-0.5 font-bold">Principle #{princ.id}</span>
                    <h5 className="text-xs font-bold text-ink font-mono mt-1">{princ.name}</h5>
                    <p className="text-[11px] text-ink/75 font-sans mt-1 leading-relaxed">{princ.definition}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
