/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TrizSession, InventivePrinciple } from "../types";
import { ENGINEERING_PARAMETERS, INVENTIVE_PRINCIPLES, getContradictionPrinciples } from "../data/trizData";
import { List, CheckSquare, Save, Download, ArrowLeft, Terminal, AlertTriangle } from "lucide-react";

interface PrinciplesStepProps {
  session: TrizSession;
  onChange: (updates: Partial<TrizSession>) => void;
  onPrev: () => void;
  onRestart: () => void;
}

export function PrinciplesStep({ session, onChange, onPrev, onRestart }: PrinciplesStepProps) {
  const improvingId = session.improvingParamId || 1;
  const worseningId = session.worseningParamId || 1;

  const improvingParam = ENGINEERING_PARAMETERS.find((p) => p.id === improvingId);
  const worseningParam = ENGINEERING_PARAMETERS.find((p) => p.id === worseningId);

  // Recommended principle IDs
  const principleIds = getContradictionPrinciples(improvingId, worseningId);

  const [answers, setAnswers] = useState<Record<number, string>>(session.principleAnswers || {});
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleAnswerChange = (principleId: number, text: string) => {
    const updatedAnswers = { ...answers, [principleId]: text };
    setAnswers(updatedAnswers);
    onChange({ principleAnswers: updatedAnswers });
  };

  const handleCompleteSession = () => {
    onChange({ completed: true });
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 4000);
  };

  // Compile full Markdown journal of the diagnostic run
  const generateMarkdownReport = () => {
    let md = `# TRIZ Diagnostic Problem Solving Session Journal\n`;
    md += `Generated on: ${new Date().toISOString().substring(0, 10)}\n\n`;
    md += `## PHASE 1: Ideal Final Result (IFR)\n`;
    md += `- **System Name**: ${session.systemName}\n`;
    md += `- **Core Function / Problem**: ${session.coreProblem}\n`;
    md += `- **Formulated IFR**: ${session.ifrDraft}\n\n`;
    md += `## PHASE 2: Technical Contradiction Coordinates\n`;
    md += `- **Primary Objective (A - To Improve)**: Parameter #${improvingId} - ${improvingParam?.name}\n`;
    md += `- **Unintended Degradation (B - Worsening)**: Parameter #${worseningId} - ${worseningParam?.name}\n\n`;
    md += `## PHASE 3: Inventive Principles Applied\n\n`;

    principleIds.forEach((pId, index) => {
      const principle = INVENTIVE_PRINCIPLES[pId];
      if (principle) {
        md += `### [${index + 1}] Principle #${principle.id}: ${principle.name}\n`;
        md += `> **Standard Definition**: ${principle.definition}\n\n`;
        md += `**Analytical Questions formulated for IFR integration:**\n`;
        principle.questions.forEach((q) => {
          md += `- *${q}*\n`;
        });
        md += `\n**Engineer's Analytical Findings & Solution application:**\n`;
        md += `${answers[pId] || "*Declined / Left blank by engineer*"}\n\n`;
        md += `---\n\n`;
      }
    });

    md += `*TRIZ Coach Engine: Deterministic Analytical Framework Execution Complete. User ownership maintained.*`;
    return md;
  };

  const handleDownloadReport = () => {
    const content = generateMarkdownReport();
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `triz_journal_${session.systemName.toLowerCase().replace(/\s+/g, "_")}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="principles-step-container">
      {/* Informational Banner */}
      <div className="border bg-bg/50 border-ink p-4 rounded-none flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between animate-fade-in">
        <h2 className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
          PHASE 3: Inventive Principle Resolution
        </h2>
        <div className="flex gap-2">
          <span className="text-xs font-mono text-bg bg-ink border border-ink px-3 py-1 font-bold">
            Coordinates: #{improvingId} &rarr; #{worseningId}
          </span>
        </div>
      </div>

      {improvingId === worseningId && (
        <div className="p-4 bg-white/95 border-2 border-dashed border-rose-600 text-rose-700 flex items-start gap-2.5 text-xs font-mono leading-relaxed shadow-[2px_2px_0px_0px_rgba(225,29,72,0.2)]">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
          <div className="space-y-1">
            <span className="font-bold underline uppercase block text-[10px]">Physical Contradiction Detected</span>
            <p className="text-xs font-sans">A single property is coupled against itself here. Standard separation guidelines are automatically injected (Separation on Time, Space, Component, or Parameter States) to guide resolution.</p>
          </div>
        </div>
      )}

      {/* Recommended Principles Grid */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-ink/80 font-mono flex items-center gap-1.5 border-b border-ink/20 pb-2">
          <Terminal className="w-4 h-4 text-ink" />
          Recommended Concept Principles
        </h3>

        <div className="grid grid-cols-1 gap-6">
          {principleIds.map((pId, idx) => {
            const principle = INVENTIVE_PRINCIPLES[pId];
            if (!principle) return null;
            const textValue = answers[pId] || "";
            const charCount = textValue.length;

            return (
              <div key={pId} className="border-2 border-ink rounded-none bg-white flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(30,64,175,1)]">
                {/* Header */}
                <div className="p-4 bg-bg/40 border-b-2 border-ink flex items-start sm:items-center justify-between gap-4 flex-wrap">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-bg bg-ink px-2 py-1 uppercase">
                      Principle #{principle.id}
                    </span>
                    <h4 className="text-base font-bold text-ink font-serif italic mt-2">{principle.name}</h4>
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 border ${
                    charCount > 15
                      ? "bg-bg border-ink text-ink font-bold"
                      : "bg-white border-ink/20 text-ink/50"
                  }`}>
                    {charCount > 15 ? "Analyzed" : "Pending Analysis"}
                  </span>
                </div>

                {/* Definition */}
                <div className="p-4 bg-white border-b border-ink/15 leading-relaxed text-left">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-ink/60 block mb-1">Standard Definition</span>
                  <p className="text-xs text-ink/80 italic font-mono font-light bg-bg/20 p-2.5 border-l-4 border-ink">
                    &ldquo;{principle.definition}&rdquo;
                  </p>
                </div>

                {/* Analytical Prompting Questions */}
                <div className="p-4 bg-bg/10 space-y-3 border-b border-ink/15 text-left">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-ink/60 block">Target Problem Solving Prompts</span>
                  <div className="space-y-2">
                    {principle.questions.map((q, qidx) => (
                      <div key={qidx} className="p-3 bg-white border border-ink/15 text-xs text-ink/80 italic rounded-none">
                        &bull; <span className="text-ink">{q}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Formulation Workspace */}
                <div className="p-4 space-y-2 text-left bg-white">
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-ink/70 font-bold">
                    Apply to your Phase 1 IFR: <span className="text-ink/60 font-sans italic">({session.ifrDraft})</span>
                  </label>
                  <textarea
                    id={`principle-answer-${pId}`}
                    rows={3}
                    placeholder="Document your specific technical application. Example: 'By pre-buckling the containment wall (Principle #9), we absorb transient temperatures without adding heavy trusses...'"
                    value={textValue}
                    onChange={(e) => handleAnswerChange(pId, e.target.value)}
                    className="w-full bg-white border border-ink focus:border-ink/80 rounded-none p-2.5 text-xs text-ink placeholder-ink/40 focus:outline-none resize-none transition-colors font-mono"
                  />
                  <div className="flex justify-between items-center text-[10px] text-ink/50 font-mono">
                    <span>Target: Explicitly incorporate into IFR design dynamics.</span>
                    <span>{charCount} chars</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Completion/Export success */}
      {exportSuccess && (
        <div className="p-4 border-2 border-ink bg-bg text-ink rounded-none text-xs text-center font-mono font-bold animate-pulse shadow-[2px_2px_0px_0px_rgba(30,64,175,1)]">
          ✓ Session successfully registered. Ready for data export.
        </div>
      )}

      {/* Primary Actions bar */}
      <div className="border-t-2 border-ink/30 pt-6 flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
        <button
          id="btn-principles-prev"
          type="button"
          onClick={onPrev}
          className="px-4 py-2 border border-ink bg-white hover:bg-bg/20 text-ink font-mono text-xs rounded-none transition-colors flex items-center justify-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Conflict Coordinates
        </button>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full lg:w-auto">
          <button
            id="btn-download-journal"
            type="button"
            onClick={handleDownloadReport}
            className="flex-1 sm:flex-none px-4 py-2.5 bg-white border border-ink hover:bg-bg text-ink font-mono text-xs rounded-none transition-all flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(30,64,175,0.5)]"
          >
            <Download className="w-3.5 h-3.5" />
            Download Markdown Journal
          </button>
          
          <button
            id="btn-complete-session"
            type="button"
            onClick={handleCompleteSession}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-ink text-bg hover:bg-ink/90 font-mono font-bold text-xs rounded-none transition-all flex items-center justify-center gap-1.5 shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)]"
          >
            <Save className="w-3.5 h-3.5" />
            Lock Project Portfolio
          </button>

          <button
            id="btn-triz-restart"
            type="button"
            onClick={onRestart}
            className="px-4 py-2 border border-rose-600 bg-white text-rose-700 font-mono text-xs rounded-none hover:bg-rose-50 transition-colors flex items-center justify-center"
          >
            Reset Session Coordinates
          </button>
        </div>
      </div>
    </div>
  );
}
