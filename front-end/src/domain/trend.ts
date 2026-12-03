import type { Specialty } from "./specialty";

/** An online resource a student opens to learn more about a trend. */
export interface FurtherReading {
  readonly label: string;
  readonly url: string;
}

/** A technology or practice that matters right now in a specialty, explained simply. */
export interface Trend {
  readonly title: string;
  readonly specialty: Specialty;
  /** What it is and why it matters now, in a sentence or two. */
  readonly summary: string;
  readonly furtherReading: FurtherReading;
}
