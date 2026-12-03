import type { Specialty } from "./specialty";
import type { ToolKind } from "./tool-kind";

/** The online page that explains how to install a tool. */
export interface Installation {
  readonly label: string;
  readonly url: string;
}

/** Something a student installs to practise a specialty: software, or a skill for their AI coding agent. */
export interface Tool {
  readonly name: string;
  readonly specialty: Specialty;
  readonly kind: ToolKind;
  /** What it does for the student, in a sentence or two. */
  readonly summary: string;
  readonly installation: Installation;
}
