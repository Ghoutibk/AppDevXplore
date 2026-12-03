/** What a tool is: software for the student's computer, or a skill that teaches a task to their AI coding agent. */
export const toolKinds = ["software", "agent-skill"] as const;

export type ToolKind = (typeof toolKinds)[number];
