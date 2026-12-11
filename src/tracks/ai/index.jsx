import { PHASES, R, WEEKS, LIB } from "./roadmap.js";
import p1 from "./lessons/p1.js";
import p2 from "./lessons/p2.js";
import p3 from "./lessons/p3.js";
import p4 from "./lessons/p4.js";
import p5 from "./lessons/p5.js";
import d1 from "./drills/w1.js";
import d2 from "./drills/w2.js";
import d3 from "./drills/w3.js";
import d4 from "./drills/w4.js";
import d5 from "./drills/w5.js";

/* Syntax drills ride along on their lesson as .p (problem + several worked solutions). */
const DRILLS = { ...d1, ...d2, ...d3, ...d4, ...d5 };
const LESSONS = { ...p1, ...p2, ...p3, ...p4, ...p5 };
for (const [id, p] of Object.entries(DRILLS)) LESSONS[id] = { ...LESSONS[id], p };

function AiMap() {
  return (
    <div className="map">
      <div className="nest">
        <div className="nest-title"><b>An AI agent</b><span>an LLM in a loop that decides, acts and checks its own work</span><em>Phases 3–5</em></div>
        <div className="nest">
          <div className="nest-title"><b>LLM — the reasoning engine</b><span>calls, prompting and structured output</span><em>Phase 2</em></div>
          <div className="nest">
            <div className="nest-title"><b>Tools</b><span>functions, APIs and MCP servers it can call to act</span><em>Phase 3</em></div>
            <div className="nest">
              <div className="nest-title"><b>Memory</b><span>short-term context and long-term recall across sessions</span><em>Phase 3</em></div>
              <div className="nest-title" style={{ borderTop: "1px dashed var(--line)", paddingTop: 8 }}><b>The loop</b><span>think → act → observe → repeat, until the task is done</span><em>Phase 3</em></div>
            </div>
          </div>
        </div>
        <div className="foundation"><b>Foundation for all of it</b><span>Python &amp; software engineering · how LLMs work · prompting &amp; RAG · Phases 1–2</span></div>
      </div>
      <div className="side-col">
        <div className="side"><b>Frameworks &amp; multi-agent</b><span>LangGraph, orchestration, agents that work together</span><em>Phase 4</em></div>
        <div className="side"><b>Reliable agents</b><span>evals, tracing, guardrails, human-in-the-loop</span><em>Phase 5</em></div>
        <div className="side"><b>Ship &amp; career</b><span>deployment, LLMOps, cost, portfolio, the job</span><em>Phase 6</em></div>
        <div className="side"><b>Agent &amp; LLM security</b><span>prompt injection, tool abuse, OWASP for LLMs — legal labs only</span><em>Phase 7</em></div>
      </div>
    </div>
  );
}

export default {
  id: "ai",
  label: "AI Engineer",
  title: "Zero to Agentic AI Engineer",
  storageKey: "zero-to-ai-engineer-v1",
  unit: "weeks",
  lede: "One focused path to mastering agentic AI engineering, the way the market actually hires for it: strong Python and software foundations, everything you need to build with LLMs (prompting, structured output, RAG, evaluation and light fine-tuning), then the agentic core — tools, memory and MCP — multi-agent systems, reliable and observable agents, shipping to production, and finally securing what you built. No detours through topics juniors are no longer hired for. Every day has a lesson: the motto, a simple explanation, a hands-on task, starter code, interview questions and a clear finish line. Learn by building, one day at a time.",
  mapTitle: "What you are actually building",
  mapIntro: "An agent is an LLM wrapped in tools, memory and a loop. You build it from the inside out, on top of solid Python and LLM foundations, then make it reliable, ship it and secure it.",
  Map: AiMap,
  drillTitle: "Python syntax drills",
  drillHint: "Every coding problem from Phase 1, each with one or more worked solutions. Type the answer yourself first, then compare. Repeat until the syntax is automatic, so real-world code reads like plain English.",
  bankHint: 'Every interview question from every lesson, with model answers. Filter by phase or search a topic like "RAG", "MCP" or "prompt injection".',
  doneMessage: "Keep building agents, read new papers each week on Hugging Face, and ship something real every month.",
  rules: [
    ["70% building, 30% watching.", "A video you watched is not a skill. The agent you shipped at the end of each phase is the real test."],
    ["Push everything to GitHub.", "One repo per project with a README, a screenshot and a live demo link where possible."],
    ["Don't skip the foundations to reach agents.", "You'll hit a bug in week one of agent work that only solid Python and LLM fundamentals can fix."],
    ["Use AI as a tutor, not a ghostwriter.", "Ask it to explain and review. Type the code yourself while learning."],
    ["Behind schedule is fine.", "The order matters; the dates don't. Stretch a week into two when a topic is hard."],
    ["Write about what you learn.", "A short LinkedIn post per phase builds your profile and cements the concepts."],
  ],
  PHASES,
  WEEKS,
  R,
  LIB,
  LESSONS,
};
