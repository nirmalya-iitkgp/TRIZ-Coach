/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EngineeringParameter {
  id: number;
  name: string;
  description: string;
  category: string;
}

export interface InventivePrinciple {
  id: number;
  name: string;
  definition: string;
  questions: string[];
}

export interface TrizSession {
  id: string;
  title: string;
  date: string;
  phase: 1 | 2 | 3;
  
  // Phase 1: IFR State
  systemName: string;
  coreProblem: string;
  ifrDraft: string;
  ifrApproved: boolean;
  ifrFeedback: string;
  
  // Phase 2: Contradiction State
  improvingParamId: number | null; // 1-39
  worseningParamId: number | null; // 1-39
  contradictionLocked: boolean;
  
  // Phase 3: Analytical answers
  principleAnswers: Record<number, string>; // Principle ID -> User's analysis
  completed: boolean;
}
