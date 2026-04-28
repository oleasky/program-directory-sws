export interface DeckState {
  currentIndex: number;
  total: number;
}

export type NavigationReason = "init" | "keyboard" | "click" | "tap" | "api";

export interface SlideChangeEvent {
  index: number;
  previousIndex: number;
  total: number;
  reason: NavigationReason;
}

export type ChipVariant = "yes" | "no" | "part" | "na";

export type CardVariant =
  | "default"
  | "teal"
  | "sand"
  | "yellow"
  | "violet"
  | "navy";

export type TagVariant =
  | "default"
  | "navy"
  | "yellow"
  | "teal"
  | "orange";

export type EyebrowVariant = "navy" | "yellow" | "ink";

export interface SlideMetadata {
  label: string;
  sectionTag: string;
  pageNum: string;
}
