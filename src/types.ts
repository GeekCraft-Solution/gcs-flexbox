import colors from "./constants";

/* ---------------- colors typing ---------------- */
export type TColors = keyof typeof colors;

/* ---------------- base typing ---------------- */
export type TWrap = "wrap" | "nowrap";
export type TDirection = "row" | "column";
export type TContent =
  | "center"
  | "flex-start"
  | "flex-end"
  | "space-between"
  | "space-around"
  | "space-evenly";
export type TItems =
  | "center"
  | "flex-start"
  | "flex-end"
  | "stretch"
  | "baseline";
export type TMedia = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

/* ---------------- props types ---------------- */
export type IFlexProps = {
  wrap?: { [K in TMedia]?: TWrap } | TWrap;
  direction?: { [K in TMedia]?: TDirection } | TDirection;
  content?: { [K in TMedia]?: TContent } | TContent;
  align_items?: { [K in TMedia]?: TItems } | TItems;
  align_content?: { [K in TMedia]?: TItems } | TItems;
  gap?: { [K in TMedia]?: number } | number;
  row_gap?: { [K in TMedia]?: number } | number;
  column_gap?: { [K in TMedia]?: number } | number;
};
export interface IRowProps extends IFlexProps {
  width?: string;
  minWidth?: string;
  height?: string;
  backgroundColor?: TColors;
  padding?: string;
  borderRadius?: string;
}
export interface IColumnProps extends IFlexProps {
  size: { [K in TMedia]?: number } | number;
  difference: { [K in TMedia]?: number } | number;
}
