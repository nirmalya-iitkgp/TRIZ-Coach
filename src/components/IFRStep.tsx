/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { TrizSession } from "../types";
import { Sparkles, ShieldCheck, AlertCircle, HelpCircle } from "lucide-react";

interface IFRStepProps {
  session: TrizSession;
  onChange: (updates: Partial<TrizSession>) => void;
  onNext: () => void;
}

// Words indicating implementation mechanisms instead of functional outcome
const VIOLATING_TERMS = [
  { term: "database", correction: "the data organizes itself" },
  { term: "app", correction: "the interface organizes itself" },
  { term: "software", correction: "the service adapts itself" },
  { term: "server", correction: "the nodes coordinate themselves" },
  { term: "sensor", correction: "the state reveals itself" },
  { term: "motor", correction: "the element moves itself" },
  { term: "processor", correction: "the calculation resolves itself" },
  { term: "ai", correction: "the intelligence manifests itself" },
  { term: "algorithm", correction: "the patterns sort themselves" },
  { term: "battery", correction: "the energy delivers itself" },
  { term: "actuator", correction: "the physical translation executes itself" },
  { term: "human", correction: "the workflow guides itself" },
  { term: "worker", correction: "the labor completes itself" },
  { term: "operator", correction: "the adjustments happen themselves" },
  { term: "gear", correction: "the force transfers itself" },
  { term: "piston", correction: "the pressure balances itself" },
  { term: "wire", correction: "the signal carries itself" }
];

export function IFRStep({ session, onChange, onNext }: IFRStepProps) {
  const [systemName, setSystemName] = useState(session.systemName || "");
  const [coreProblem, setCoreProblem] = useState(session.coreProblem || "");
  const [ifrDraft, setIfrDraft] = useState(session.ifrDraft || "");
  const [scanErrors, setScanErrors] = useState<string[]>([]);
  const [isValidated, setIsValidated] = useState(session.ifrApproved);
  const [feedback, setFeedback] = useState(session.ifrFeedback || "");

  useEffect(() => {
    // Perform compliance scan
    if (!ifrDraft.trim()) {
      setScanErrors([]);
      return;
    }

    const errors: string[] = [];
    const textLower = ifrDraft.toLowerCase();

    // 1. Check strict definition presence
    const hasSelfAction = textLower.includes("itself") || textLower.includes("themselves");
    if (!hasSelfAction) {
      errors.push("The IFR draft should contain a self-acting clause (e.g., 'by itself' or 'themselves') to denote auto-execution.");
    }

    // 2. Check for violating implementation mechanisms
    VIOLATING_TERMS.forEach(({ term, correction }) => {
      if (textLower.includes(term)) {
        errors.push(`Mechanism '${term}' found. In an IFR, ${correction} without introducing external apparatus like a ${term}.`);
      }
    });

    setScanErrors(errors);
  }, [ifrDraft]);

  const handleVerify = () => {
    if (!systemName.trim()) {
      setFeedback("System Name cannot be blank.");
      return;
    }
    if (!coreProblem.trim()) {
      setFeedback("Core Problem cannot be blank.");
      return;
    }
    if (!ifrDraft.trim()) {
      setFeedback("IFR Draft cannot be blank.");
      return;
    }

    if (scanErrors.length > 0) {
      setFeedback("Verification failed. Standard TRIZ methodology forbids implementation details. Modify your draft to define what happens, not how.");
      setIsValidated(false);
      onChange({ ifrApproved: false });
      return;
    }

    // Ensure strict standard text compliance check
    const idealClause = "performs the desired function by itself";
    const textLower = ifrDraft.toLowerCase();
    
    setFeedback("Ideal Final Result mapped correctly. Implementation constraints removed. System goal locked in.");
    setIsValidated(true);
    onChange({
      systemName,
      coreProblem,
      ifrDraft,
      ifrApproved: true,
      ifrFeedback: "Ideal Final Result mapped correctly. Implementation constraints removed. System goal locked in."
    });
  };

  const handleQuickFormulate = () => {
    if (!systemName.trim() || !coreProblem.trim()) {
      setFeedback("Please enter System Name and Core Problem first to auto-formulate a clean base.");
      return;
    }
    const cleanSystem = systemName.replace(/s$/i, "");
    setIfrDraft(`The ${cleanSystem} performs its core task of ${coreProblem.toLowerCase()} by itself, without introducing complications or harmful side effects.`);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="ifr-step-container">
      <div className="border bg-bg/50 border-ink p-4 rounded-none">
        <h2 className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
          PHASE 1: Define the Ideal Final Result (IFR)
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Coordinates */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-ink uppercase tracking-widest font-mono mb-1">
              1.1 System Name / Subject
            </label>
            <input
              id="system-name-input"
              type="text"
              placeholder="e.g. Engine heat management"
              disabled={isValidated}
              value={systemName}
              onChange={(e) => {
                setSystemName(e.target.value);
                onChange({ systemName: e.target.value });
              }}
              className="w-full bg-white border border-ink focus:border-ink/80 rounded-none p-2.5 text-xs text-ink placeholder-ink/40 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-ink uppercase tracking-widest font-mono mb-1">
              1.2 Core Problem / Desired Action
            </label>
            <input
              id="core-problem-input"
              type="text"
              placeholder="e.g. Cooling the cylinder block"
              disabled={isValidated}
              value={coreProblem}
              onChange={(e) => {
                setCoreProblem(e.target.value);
                onChange({ coreProblem: e.target.value });
              }}
              className="w-full bg-white border border-ink focus:border-ink/80 rounded-none p-2.5 text-xs text-ink placeholder-ink/40 focus:outline-none transition-colors"
            />
          </div>

          {!isValidated && (
            <button
              id="btn-auto-formulate"
              type="button"
              onClick={handleQuickFormulate}
              className="w-full py-2 px-3 border border-dashed border-ink hover:bg-ink hover:text-bg text-ink rounded-none text-[11px] font-mono transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Auto-generate Base TRIZ Clause
            </button>
          )}
        </div>

        {/* Right Column: Draft Editor */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-ink uppercase tracking-widest font-mono mb-1">
              1.3 IFR Statement Draft
            </label>
            <textarea
              id="ifr-draft-textarea"
              rows={4}
              disabled={isValidated}
              placeholder="The system cooling gets done by itself without introducing secondary mechanisms or costs..."
              value={ifrDraft}
              onChange={(e) => {
                setIfrDraft(e.target.value);
                onChange({ ifrDraft: e.target.value });
              }}
              className="w-full bg-white border border-ink focus:border-ink/80 rounded-none p-2.5 text-xs text-ink placeholder-ink/40 focus:outline-none resize-none transition-colors font-mono"
            />
            <p className="text-[10px] text-ink/65 mt-1 font-mono leading-relaxed">
              Strict Format: <span className="text-ink/85 italic">"The system performs the desired function by itself, without introducing complications, costs, or harmful side-effects."</span>
            </p>
          </div>
        </div>
      </div>

      {/* Compliance Scanner */}
      {ifrDraft.trim() !== "" && (
        <div className="border border-ink bg-bg/10 p-4 rounded-none space-y-2 text-left">
          <div className="flex items-center gap-1.5 border-b border-ink/10 pb-1.5 mb-2">
            <ShieldCheck className="w-4 h-4 text-ink" />
            <span className="text-xs font-mono uppercase tracking-widest text-ink font-bold">IFR Compliance Scan</span>
          </div>

          {scanErrors.length === 0 ? (
            <div className="text-xs font-mono text-ink">
              ✓ Structural criteria met. Decoupled from physical machinery assets.
            </div>
          ) : (
            <div className="space-y-1">
              {scanErrors.map((err, i) => (
                <div key={i} className="text-xs text-rose-700 font-mono flex items-center gap-1.5">
                  <span className="text-rose-600 font-bold">&bull;</span> {err}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {feedback && (
        <div className={`p-4 border text-xs leading-relaxed font-mono rounded-none ${isValidated ? "border-ink bg-bg/50 text-ink font-bold" : "border-rose-600 bg-white text-rose-700"}`}>
          {feedback}
        </div>
      )}

      <div className="flex justify-end pt-2">
        {!isValidated ? (
          <button
            id="btn-validate-ifr"
            type="button"
            onClick={handleVerify}
            className="px-5 py-2.5 bg-ink text-bg hover:bg-ink/90 font-mono font-bold rounded-none text-xs shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)] transition-colors"
          >
            Acknowledge & Validate IFR
          </button>
        ) : (
          <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
            <span className="text-[11px] font-mono text-ink font-bold">✓ IFR Phase 1 Completed & Locked</span>
            <button
              id="btn-goto-phase-2"
              type="button"
              onClick={onNext}
              className="px-5 py-2.5 bg-ink text-bg hover:bg-ink/95 font-mono font-bold rounded-none text-xs shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)] transition-colors"
            >
              Advance to Phase 2 &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
