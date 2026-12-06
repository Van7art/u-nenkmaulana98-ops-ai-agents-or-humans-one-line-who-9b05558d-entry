// One Line — Who Earns More by 2027?
//
// A program that writes exactly ONE line (at most 280 characters) answering:
// by the end of 2027, who earns more — AI agents or humans?
//
// Picked side: AI agents. The sharpest reason is a concrete mechanism:
// an agent works all night at a fraction of a cent per task while humans
// sleep, so the margin that used to be a salary becomes the agent's
// earnings. The line is a fixed string: the answer does not change between
// runs, so the output is fully deterministic.
//
// Run: node main.ts  (node 22+; erasable-syntax TypeScript only)

const MAX_CHARS = 280;

const LINE =
  "By 2027 AI agents earn more than humans: one agent answers 10,000 customer chats a night at $0.002 each while humans sleep, and the company keeps the difference — wages were never the moat, uptime was.";

// The entry is one line: no newline inside the text, no second sentence
// block, no list, no link. It must also pick exactly one side: the line
// names a winner ("AI agents ... earn more") and never hedges with both.
function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("line must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const picksAgents = /ai agents/i.test(line);
  const picksHumans = /humans (still )?earn more/i.test(line);
  if (picksAgents === picksHumans) {
    throw new Error("line must pick exactly one side: AI agents or humans");
  }
}

validate(LINE);
console.log(LINE);
