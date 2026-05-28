/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TrizSession, EngineeringParameter } from "../types";
import { ENGINEERING_PARAMETERS } from "../data/trizData";
import { Search, Info, HelpCircle, AlertCircle, RefreshCw } from "lucide-react";

interface ContradictionStepProps {
  session: TrizSession;
  onChange: (updates: Partial<TrizSession>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ContradictionStep({ session, onChange, onNext, onPrev }: ContradictionStepProps) {
  const [improvingId, setImprovingId] = useState<number | null>(session.improvingParamId);
  const [worseningId, setWorseningId] = useState<number | null>(session.worseningParamId);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [diagnosticsMsg, setDiagnosticsMsg] = useState("");
  const [locked, setLocked] = useState(session.contradictionLocked);

  // Filter 39 parameters
  const filteredParams = ENGINEERING_PARAMETERS.filter((param) => {
    const matchesSearch =
      param.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      param.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      param.id.toString() === searchQuery;
    const matchesCategory = selectedCategory === "All" || param.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "Physical & Geometry", "Dynamics & Energy", "Systems & Quality", "Usability & Cost"];

  const handleSelectParameter = (id: number, type: "improving" | "worsening") => {
    if (locked) return;
    if (type === "improving") {
      setImprovingId(id);
      onChange({ improvingParamId: id });
    } else {
      setWorseningId(id);
      onChange({ worseningParamId: id });
    }
  };

  const handleLockContradiction = () => {
    if (!improvingId || !worseningId) {
      setDiagnosticsMsg("Invalid input for TRIZ framework. Please define the specific engineering parameter that degrades when you attempt to optimize your system.");
      return;
    }

    setDiagnosticsMsg("Engineering Contradiction formally registered in the contradiction matrix.");
    setLocked(true);
    onChange({
      improvingParamId: improvingId,
      worseningParamId: worseningId,
      contradictionLocked: true
    });
  };

  const handleUnlock = () => {
    setLocked(false);
    setDiagnosticsMsg("");
    onChange({ contradictionLocked: false });
  };

  const improvingParam = ENGINEERING_PARAMETERS.find((p) => p.id === improvingId);
  const worseningParam = ENGINEERING_PARAMETERS.find((p) => p.id === worseningId);

  return (
    <div className="space-y-6" id="contradiction-step-container">
      {/* Step Header */}
      <div className="border bg-bg/50 border-ink p-4 rounded-none animate-fade-in">
        <h2 className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
          PHASE 2: Establish the Technical Contradiction
        </h2>
      </div>

      {/* Current Selection Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Improving Box */}
        <div className={`p-4 rounded-none border-2 transition-all ${
          improvingId
            ? "bg-white border-ink shadow-[4px_4px_0px_0px_rgba(30,64,175,1)]"
            : "bg-transparent border-dashed border-ink/40"
        }`}>
          <div className="flex justify-between items-center border-b border-ink/10 pb-1.5 mb-3">
            <span className="text-[10px] font-mono tracking-widest text-ink uppercase font-bold">
              FEATURE TO IMPROVE (A)
            </span>
            {improvingId && <span className="text-xs font-mono bg-ink text-bg px-2 py-0.5 font-bold">#{improvingId}</span>}
          </div>
          {improvingParam ? (
            <div>
              <h3 className="text-sm font-bold text-ink font-mono">{improvingParam.name}</h3>
              <p className="text-xs text-ink/75 mt-1 leading-relaxed font-sans">{improvingParam.description}</p>
            </div>
          ) : (
            <div className="py-4 text-center">
              <span className="text-xs text-ink/50 italic">No parameter selected. Choose from list below.</span>
            </div>
          )}
        </div>

        {/* Worsening Box */}
        <div className={`p-4 rounded-none border-2 transition-all ${
          worseningId
            ? "bg-white border-ink shadow-[4px_4px_0px_0px_rgba(30,64,175,1)]"
            : "bg-transparent border-dashed border-ink/40"
        }`}>
          <div className="flex justify-between items-center border-b border-ink/10 pb-1.5 mb-3">
            <span className="text-[10px] font-mono tracking-widest text-ink uppercase font-bold">
              PARAMETER THAT SUFFERS (B)
            </span>
            {worseningId && <span className="text-xs font-mono bg-ink text-bg px-2 py-0.5 font-bold">#{worseningId}</span>}
          </div>
          {worseningParam ? (
            <div>
              <h3 className="text-sm font-bold text-ink font-mono">{worseningParam.name}</h3>
              <p className="text-xs text-ink/75 mt-1 leading-relaxed font-sans">{worseningParam.description}</p>
            </div>
          ) : (
            <div className="py-4 text-center">
              <span className="text-xs text-ink/50 italic">No parameter selected. Choose from list below.</span>
            </div>
          )}
        </div>
      </div>

      {diagnosticsMsg && (
        <div className={`p-4 border text-xs leading-relaxed font-mono rounded-none flex items-start gap-2.5 ${
          diagnosticsMsg.includes("Invalid")
            ? "border-rose-600 bg-white text-rose-700"
            : "border-ink bg-bg/50 text-ink font-bold"
        }`}>
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{diagnosticsMsg}</span>
        </div>
      )}

      {/* Parameter Explorer (Only visible when unlocked) */}
      {!locked ? (
        <div className="border-2 border-ink rounded-none overflow-hidden bg-bg/10">
          {/* Filters Bar */}
          <div className="p-4 border-b-2 border-ink bg-white flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:max-w-xs">
              <input
                id="param-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search parameters or input ID..."
                className="w-full bg-white border border-ink focus:border-ink/80 rounded-none pl-8 pr-3 py-2 text-xs text-ink placeholder-ink/45 font-mono focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-ink absolute left-2.5 top-3" />
            </div>

            <div className="flex flex-wrap gap-1.5 justify-center md:justify-end">
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`btn-cat-${cat.replace(/\s+/g, "-")}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1.5 border text-[10px] font-mono transition-all rounded-none ${
                    selectedCategory === cat
                      ? "bg-ink border-ink text-bg font-bold shadow-[2px_2px_0px_0px_rgba(30,64,175,0.2)]"
                      : "bg-white border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List/Grid of Parameters */}
          <div className="max-h-80 overflow-y-auto divide-y divide-ink/10 block bg-white">
            {filteredParams.length > 0 ? (
              filteredParams.map((param) => {
                const isImproving = improvingId === param.id;
                const isWorsening = worseningId === param.id;
                return (
                  <div
                    key={param.id}
                    className="p-4 hover:bg-bg/25 grid grid-cols-1 md:grid-cols-12 gap-3 items-center transition-colors font-sans"
                  >
                    <div className="md:col-span-1 text-xs font-mono text-ink/60 font-bold">
                      #{param.id}
                    </div>
                    <div className="md:col-span-8 space-y-1.5 text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-ink font-mono">
                          {param.name}
                        </span>
                        <span className="text-[9px] px-2 py-0.5 border border-ink bg-bg text-ink/85 font-mono font-bold leading-normal">
                          {param.category}
                        </span>
                      </div>
                      <p className="text-xs text-ink/75 leading-relaxed font-sans">{param.description}</p>
                    </div>
                    <div className="md:col-span-3 flex justify-end gap-2">
                      <button
                        id={`btn-param-improve-${param.id}`}
                        onClick={() => handleSelectParameter(param.id, "improving")}
                        className={`px-2.5 py-1.5 text-[10px] font-mono border transition-all rounded-none ${
                          isImproving
                            ? "bg-ink border-ink text-bg font-bold shadow-[1px_1px_0px_0px_rgba(30,64,175,1)]"
                            : "bg-white border-ink/30 hover:border-ink text-ink/85 hover:text-ink"
                        }`}
                      >
                        Improve A
                      </button>
                      <button
                        id={`btn-param-worsen-${param.id}`}
                        onClick={() => handleSelectParameter(param.id, "worsening")}
                        className={`px-2.5 py-1.5 text-[10px] font-mono border transition-all rounded-none ${
                          isWorsening
                            ? "bg-ink border-ink text-bg font-bold shadow-[1px_1px_0px_0px_rgba(30,64,175,1)]"
                            : "bg-white border-ink/30 hover:border-ink text-ink/85 hover:text-ink"
                        }`}
                      >
                        Worsen B
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center bg-bg/10 border-2 border-dashed border-ink/30 m-4 rounded-none text-xs text-ink/65 font-mono">
                No matching engineering parameters. Rephrase search parameter query.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 border-2 border-ink bg-bg/25 rounded-none flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono uppercase tracking-widest text-ink/65 font-bold block">CONFLICT COORDINATES REGISTERED</span>
            <span className="text-xs text-ink font-mono font-bold">
              Improve Parameter #{improvingId} ({improvingParam?.name}) vs. Worsen Parameter #{worseningId} ({worseningParam?.name})
            </span>
          </div>
          <button
            id="btn-edit-contradiction"
            onClick={handleUnlock}
            className="px-3 py-1.5 text-xs font-mono border border-ink hover:bg-ink hover:text-bg bg-white text-ink rounded-none flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_rgba(30,64,175,1)]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Modify Coordinates
          </button>
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex justify-between items-center pt-2 flex-wrap sm:flex-nowrap gap-3">
        <button
          id="btn-contradiction-prev"
          type="button"
          onClick={onPrev}
          className="px-4 py-2 border border-ink bg-white hover:bg-bg/20 text-ink font-mono text-xs rounded-none transition-colors"
        >
          &larr; Return to Phase 1
        </button>

        {!locked ? (
          <button
            id="btn-lock-contradiction"
            type="button"
            onClick={handleLockContradiction}
            className="px-5 py-2.5 bg-ink text-bg font-mono font-bold rounded-none text-xs shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)] transition-colors"
          >
            Lock Technical Contradiction
          </button>
        ) : (
          <button
            id="btn-contradiction-next"
            type="button"
            onClick={onNext}
            className="px-5 py-2.5 bg-ink text-bg font-mono font-bold rounded-none text-xs shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)] transition-colors"
          >
            Advance to Phase 3 &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
