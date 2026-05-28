# TRIZ Coach

A highly structured, deterministic engineering innovation workspace built in strict accordance with Classical TRIZ (Theory of Inventive Problem Solving) methodologies. It guides engineers, scientists, and software architects sequentially through the classical three-phase problem-solving sequence to resolve difficult technical trade-offs without making harmful compromises or falling back on generic, open-ended GenAI suggestions.

---

## 🎨 Design Theme & Core Aesthetic

- **Royal Blue Blueprint Theme**: Modeled after a professional laboratory diagnostic cockpit, using crisp high-contrast off-whites, neutral slate background fills, deep royal blue highlights, and warm amber accents.
- **Typographical Precision**: Pure monospace text blocks paired with clean "Inter" sans-serif headings to project technical credibility.
- **Generous Spatial Rhythm**: Organized and segmented layouts with dense metadata and clear spacing to reduce screen friction.

---

## ⚙️ Three-Phase Problem-Solving Sequence

### 🚀 PHASE 1: Define the Ideal Final Result (IFR)
1. **System & Conflict Mapping**: Define the exact system name (subject) and the core functional problem you are trying to solve.
2. **IFR Strict Clause Guidance**: Formulates the goal under the strict TRIZ premise: *"The system performs its core action by itself, without introducing complications, costs, or secondary harmful side-effects."*
3. **Automated Compliance Scanner**: Scans user inputs in real-time. If it finds implementation details or physical mechanisms (e.g., *database, app, sensor, motor, human labor, etc.*), it actively flags which term is non-compliant and guides the user how to rephrase the outcome (e.g. *"In an IFR, the data must organize itself without introducing storage mechanisms like a database"*).
4. **Lock Action**: Once verified compliant, the core goal is locked to prevent shifting definition parameters downstream.

### 📐 PHASE 2: Map the Technical Contradiction
1. **Engineering Selection**: Innovators select from the standard **39 Classical TRIZ Engineering Parameters** (such as Speed, Weight, Reliability, Device Complexity, Stress or Pressure, and Ease of Manufacture).
2. **A vs. B Tradeoff**: Users configure:
   - **Parameter to Improve (A)**: The desired operational metric.
   - **Parameter that Suffers (B)**: The part of the system that degrades as a result of optimizing A.
3. **Lock Coordinates**: Do not proceed to Phase 3 until both coordinate variables are registered.

### 💡 PHASE 3: Apply Matrix & Inventive Principles
1. **Intersection Lookups**: Programmatically maps coordinates to the Classical 39x39 Contradiction Matrix.
2. **Retrieve Standard Recommendations**: Recommends the corresponding, historic **40 Inventive Principles** with original legal definitions.
3. **Targeted Analytical Prompting**: Poses custom-crafted, demanding, engineer-led analytical queries asking specifically how to inject that principle into their Phase 1 IFR state.
4. **Physical Contradiction Safety**: If the same parameter is selected against itself, or an intersection is empty, the engine defaults to physical contradiction separation rules (*Separation in Time, Separation in Space, Separation in Scale*).
5. **Session Logs Portfolio**: Allows compiling, saving, and downloading a professional Markdown problem-solving journal.

---

## 💾 Core Technical Attributes

- **Offline-First Resilience**: Full client-side execution utilizing reliable `localStorage` structures to preserve multiple session labs.
- **Modular React Architecture**: Deconstructed cleanly into isolated components (`IFRStep.tsx`, `ContradictionStep.tsx`, `PrinciplesStep.tsx`, `TrizMatrixTable.tsx`) to maximize source legibility and system throughput.
