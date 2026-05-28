/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { TrizSession } from "./types";
import { IFRStep } from "./components/IFRStep";
import { ContradictionStep } from "./components/ContradictionStep";
import { PrinciplesStep } from "./components/PrinciplesStep";
import { TrizMatrixTable } from "./components/TrizMatrixTable";
import { List, ClipboardList, Lightbulb, Compass, FileText, ChevronRight, PlusCircle, Trash2, HelpCircle } from "lucide-react";

const LOCAL_STORAGE_KEY = "triz_coach_sessions";

export default function App() {
  const [sessions, setSessions] = useState<TrizSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Load portfolios from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveSessionId(parsed[0].id);
          return;
        }
      }
    } catch (e) {
      console.error("Error reading local TRIZ sessions", e);
    }
    // Setup initial clean session if none
    const initSession: TrizSession = {
      id: "session_" + Date.now(),
      title: "New Solution Session",
      date: new Date().toISOString().substring(0, 10),
      phase: 1,
      systemName: "",
      coreProblem: "",
      ifrDraft: "",
      ifrApproved: false,
      ifrFeedback: "",
      improvingParamId: null,
      worseningParamId: null,
      contradictionLocked: false,
      principleAnswers: {},
      completed: false
    };
    setSessions([initSession]);
    setActiveSessionId(initSession.id);
  }, []);

  // Save portfolios to local storage on changes
  const saveSessions = (updated: TrizSession[]) => {
    setSessions(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Error writing local sessions", e);
    }
  };

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  const handleUpdateActiveSession = (updates: Partial<TrizSession>) => {
    if (!activeSessionId) return;
    const nextSessions = sessions.map((s) => {
      if (s.id === activeSessionId) {
        const next = { ...s, ...updates } as TrizSession;
        // Dynamically compute title if updating systemName
        if (updates.systemName !== undefined) {
          next.title = updates.systemName.trim() ? updates.systemName.slice(0, 30) : "New Solution Session";
        }
        return next;
      }
      return s;
    });
    saveSessions(nextSessions);
  };

  const handleCreateNewSession = () => {
    const id = "session_" + Date.now();
    const newS: TrizSession = {
      id,
      title: "New Solution Session",
      date: new Date().toISOString().substring(0, 10),
      phase: 1,
      systemName: "",
      coreProblem: "",
      ifrDraft: "",
      ifrApproved: false,
      ifrFeedback: "",
      improvingParamId: null,
      worseningParamId: null,
      contradictionLocked: false,
      principleAnswers: {},
      completed: false
    };
    const updated = [newS, ...sessions];
    saveSessions(updated);
    setActiveSessionId(id);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = sessions.filter((s) => s.id !== id);
    if (filtered.length === 0) {
      const fallback: TrizSession = {
        id: "session_" + Date.now(),
        title: "New Solution Session",
        date: new Date().toISOString().substring(0, 10),
        phase: 1,
        systemName: "",
        coreProblem: "",
        ifrDraft: "",
        ifrApproved: false,
        ifrFeedback: "",
        improvingParamId: null,
        worseningParamId: null,
        contradictionLocked: false,
        principleAnswers: {},
        completed: false
      };
      saveSessions([fallback]);
      setActiveSessionId(fallback.id);
    } else {
      saveSessions(filtered);
      if (activeSessionId === id) {
        setActiveSessionId(filtered[0].id);
      }
    }
  };

  const handleRestartActiveSession = () => {
    if (!activeSessionId) return;
    handleUpdateActiveSession({
      phase: 1,
      systemName: "",
      coreProblem: "",
      ifrApproved: false,
      ifrDraft: "",
      ifrFeedback: "",
      improvingParamId: null,
      worseningParamId: null,
      contradictionLocked: false,
      principleAnswers: {},
      completed: false
    });
  };

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col font-sans border-8 md:border-[16px] border-ink selection:bg-ink selection:text-bg">
      {/* Sleek Technical Header */}
      <header className="border-b-2 border-ink bg-white px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between sticky top-0 z-50 gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/images/triz_icon_1779975184462.png"
            alt="TRIZ Engine Logo"
            className="w-9 h-9 border-2 border-ink bg-bg p-0.5"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-xl font-bold tracking-tight font-serif italic text-ink leading-none">
              TRIZ COACH
            </h1>
            <span className="text-[9px] text-ink/70 tracking-wider font-mono uppercase block mt-1">
              Contradiction Solver
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
          <button
            onClick={() => setIsHelpOpen(true)}
            id="btn-triz-help"
            className="flex items-center gap-2 bg-ink text-bg px-3.5 py-1.5 text-xs font-mono uppercase font-bold tracking-wider cursor-pointer hover:bg-ink/90 transition-all shadow-[2px_2px_0px_0px_rgba(30,64,175,0.3)] border border-ink"
          >
            <HelpCircle className="w-4 h-4" />
            Help / What is TRIZ?
          </button>
        </div>
      </header>

      {/* Main Console Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white">
        {/* Sidebar: Solution Portfolios */}
        <aside className="lg:col-span-3 lg:border-r-2 border-b-2 lg:border-b-0 border-ink bg-bg/40 p-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-ink/30 pb-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-ink font-mono flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-ink" />
                Solution Portfolios
              </h2>
              <button
                onClick={handleCreateNewSession}
                id="btn-new-session"
                className="text-ink hover:bg-ink hover:text-bg p-1 border border-ink transition-colors"
                title="Create New Solution Lab"
              >
                <PlusCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-64 lg:max-h-[calc(100vh-16rem)] overflow-y-auto block pr-1">
              {sessions.map((s) => {
                const isActive = s.id === activeSessionId;
                return (
                  <div
                    key={s.id}
                    id={`session-card-${s.id}`}
                    onClick={() => setActiveSessionId(s.id)}
                    className={`p-3 border text-left cursor-pointer transition-all flex justify-between items-start group ${
                      isActive
                        ? "bg-white border-2 border-ink shadow-[3px_3px_0px_0px_rgba(30,64,175,1)]"
                        : "bg-transparent border border-ink/10 hover:border-ink/50 hover:bg-white/50"
                    }`}
                  >
                    <div className="space-y-1 min-w-0 pr-2">
                      <h3 className={`text-xs font-bold truncate font-mono ${isActive ? "text-ink" : "text-ink/80"}`}>
                        {s.title || "New Solution Lab"}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] text-ink/60 font-mono">
                        <span>Phase {s.phase}/3</span>
                        <span>&bull;</span>
                        <span>{s.date}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleDeleteSession(s.id, e)}
                      className="text-ink/50 hover:text-rose-600 hover:bg-white p-1 border border-transparent hover:border-ink transition-all opacity-0 group-hover:opacity-100"
                      title="Delete portfolio"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </aside>

        {/* Center: Interactive Solver Environment */}
        <main className="lg:col-span-9 p-6 md:p-8 space-y-8 max-w-5xl w-full mx-auto">
          {activeSession ? (
            <div className="space-y-8 animate-fade-in text-left">
              {/* Phase Coordinates Stepper bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b-2 border-ink pb-6">
                <button
                  id="tab-phase-1"
                  disabled={activeSession.phase === 1}
                  onClick={() => handleUpdateActiveSession({ phase: 1 })}
                  className={`flex items-center gap-3 p-3.5 text-left transition-all border-2 rounded-none ${
                    activeSession.phase === 1
                      ? "bg-bg border-ink shadow-[3px_3px_0px_0px_rgba(30,64,175,1)]"
                      : "border-ink/20 text-ink/50 hover:text-ink hover:bg-bg/25 hover:border-ink/50"
                  }`}
                >
                  <span className={`h-7 w-7 text-xs font-mono font-bold flex items-center justify-center border-2 ${
                    activeSession.ifrApproved ? "bg-ink text-bg border-ink" : "bg-white border-ink text-ink"
                  }`}>
                    01
                  </span>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase font-mono block leading-none">Phase 1</span>
                    <span className="text-xs font-serif italic text-ink/80 mt-1 block">Ideal Final Result</span>
                  </div>
                </button>

                <button
                  id="tab-phase-2"
                  disabled={!activeSession.ifrApproved}
                  onClick={() => handleUpdateActiveSession({ phase: 2 })}
                  className={`flex items-center gap-3 p-3.5 text-left transition-all border-2 rounded-none ${
                    activeSession.phase === 2
                      ? "bg-bg border-ink shadow-[3px_3px_0px_0px_rgba(30,64,175,1)]"
                      : "border-ink/20 text-ink/50 hover:text-ink hover:bg-bg/25 hover:border-ink/50"
                  }`}
                >
                  <span className={`h-7 w-7 text-xs font-mono font-bold flex items-center justify-center border-2 ${
                    activeSession.contradictionLocked ? "bg-ink text-bg border-ink" : "bg-white border-ink text-ink"
                  }`}>
                    02
                  </span>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase font-mono block leading-none">Phase 2</span>
                    <span className="text-xs font-serif italic text-ink/80 mt-1 block">Contradiction Maps</span>
                  </div>
                </button>

                <button
                  id="tab-phase-3"
                  disabled={!activeSession.contradictionLocked}
                  onClick={() => handleUpdateActiveSession({ phase: 3 })}
                  className={`flex items-center gap-3 p-3.5 text-left transition-all border-2 rounded-none ${
                    activeSession.phase === 3
                      ? "bg-bg border-ink shadow-[3px_3px_0px_0px_rgba(30,64,175,1)]"
                      : "border-ink/20 text-ink/50 hover:text-ink hover:bg-bg/25 hover:border-ink/50"
                  }`}
                >
                  <span className={`h-7 w-7 text-xs font-mono font-bold flex items-center justify-center border-2 ${
                    activeSession.completed ? "bg-ink text-bg border-ink" : "bg-white border-ink text-ink"
                  }`}>
                    03
                  </span>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase font-mono block leading-none">Phase 3</span>
                    <span className="text-xs font-serif italic text-ink/80 mt-1 block">Solve & Log Journal</span>
                  </div>
                </button>
              </div>

              {/* Steps Renders */}
              {activeSession.phase === 1 && (
                <IFRStep
                  session={activeSession}
                  onChange={handleUpdateActiveSession}
                  onNext={() => handleUpdateActiveSession({ phase: 2 })}
                />
              )}

              {activeSession.phase === 2 && (
                <ContradictionStep
                  session={activeSession}
                  onChange={handleUpdateActiveSession}
                  onPrev={() => handleUpdateActiveSession({ phase: 1 })}
                  onNext={() => handleUpdateActiveSession({ phase: 3 })}
                />
              )}

              {activeSession.phase === 3 && (
                <PrinciplesStep
                  session={activeSession}
                  onChange={handleUpdateActiveSession}
                  onPrev={() => handleUpdateActiveSession({ phase: 2 })}
                  onRestart={handleRestartActiveSession}
                />
              )}

              {/* Collapsible Contradiction Explorer Card (Craft refinement) */}
              <div className="pt-6 border-t-2 border-dashed border-ink/40">
                <TrizMatrixTable />
              </div>
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 border-2 border-dashed border-ink/40 bg-bg/20">
              <span className="text-xs text-ink/65 font-mono">No active engineering workspace registered.</span>
              <button
                id="btn-create-first-session"
                onClick={handleCreateNewSession}
                className="px-5 py-2.5 bg-ink text-bg font-mono text-xs font-bold transition-all hover:bg-ink/90 shadow-[3px_3px_0px_0px_rgba(30,64,175,0.3)] block mx-auto"
              >
                Create First Portfolio Lab
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-ink bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-ink/70 gap-2">
        <span>&copy; TRIZ Coach // DETERMINISTIC WORKSTATION</span>
        <span>SYSTEM_LOG: PARSING_INPUT... OK &bull; REF: ALTSHULLER_39_P</span>
      </footer>

      {/* Help Modal */}
      {isHelpOpen && (
        <div id="help-modal-overlay" className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div id="help-modal-content" className="bg-white border-4 border-ink w-full max-w-2xl shadow-[6px_6px_0px_0px_rgba(30,64,175,1)] animate-fade-in text-ink flex flex-col max-h-[85vh]">
            <div className="bg-ink text-bg px-6 py-4 flex justify-between items-center border-b-2 border-ink">
              <h2 className="font-serif font-bold text-lg italic tracking-tight flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-bg" />
                TRIZ COMPANION GUIDE
              </h2>
              <button
                id="btn-close-help"
                onClick={() => setIsHelpOpen(false)}
                className="bg-white text-ink border border-white hover:bg-bg hover:text-ink px-2.5 py-1 text-xs font-mono font-bold tracking-wider cursor-pointer"
              >
                CLOSE [X]
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-left">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono border-b border-ink/20 pb-1 mb-2">
                  1. TRIZ in Layman's Terms
                </h3>
                <p className="text-xs text-ink/80 leading-relaxed font-sans">
                  Imagine you want a smartphone with a massive, forever-lasting battery. But a bigger battery makes the phone heavy, thick, and expensive. Standard engineering makes a compromise (a mediocre battery).
                </p>
                <p className="text-xs text-ink/80 leading-relaxed font-sans mt-2">
                  <strong>TRIZ</strong> (Theory of Inventive Problem Solving) refuses compromises. It is a systematic process that isolates the exact parameters that fight each other (the <span className="underline font-bold">Contradiction</span>) and guides you to resolve it using 40 ultimate design principles curated from millions of successful patents.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono border-b border-ink/20 pb-1 mb-2">
                  2. Critical Concept: Ideal Final Result (IFR)
                </h3>
                <p className="text-xs text-ink/80 leading-relaxed font-sans">
                  The peak of a TRIZ solution is the **Ideal Final Result**. This is a state where the system performs the desired function <em>by itself</em> without needing extra machinery, cost, human labor, or causing negative side effects. It prompts you to rethink your problem down to its physical core.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono border-b border-ink/20 pb-1 mb-2">
                  3. How To Use This Tool
                </h3>
                <ol className="text-xs text-ink/80 leading-relaxed font-mono space-y-3 pl-4 list-decimal">
                  <li>
                    <strong>Phase 1 (IFR formulation)</strong>: State your system name and the core action. Formulate and validate your Ideal Final Result drafting block.
                  </li>
                  <li>
                    <strong>Phase 2 (Technical Contradiction)</strong>: Pick Feature <span className="font-bold underline text-ink">A</span> that you want to improve, and identify Feature <span className="font-bold underline text-ink">B</span> that worsens as a result. This locks the conflict coordinates.
                  </li>
                  <li>
                    <strong>Phase 3 (Resolution Portfolio)</strong>: The workstation queries the Classical 39x39 Contradiction Matrix for you, locating the precise inventive engineering techniques. Log your designs and download your finalized markdown workbook.
                  </li>
                </ol>
              </div>
            </div>

            <div className="bg-bg/40 px-6 py-4 border-t-2 border-ink/30 flex justify-between items-center">
              <span className="text-[10px] font-mono text-ink/70">SYSTEM REF: CLASSICAL_TRIZ_GUIDE</span>
              <button
                id="btn-close-help-footer"
                onClick={() => setIsHelpOpen(false)}
                className="px-4 py-2 bg-ink text-bg font-mono font-bold text-xs hover:bg-ink/90 transition-all shadow-[2px_2px_0px_0px_rgba(30,64,175,0.3)] cursor-pointer"
              >
                Acknowledge & Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
