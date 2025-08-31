import styled, { css } from "styled-components";
import { IColumnProps, IRowProps, TMedia } from "./types";

/* ---------------- media constants ---------------- */
const mediaLists: {
  key: TMedia;
  minWidth: string;
}[] = [
  { key: "xs", minWidth: "0px" },
  { key: "sm", minWidth: "576px" },
  { key: "md", minWidth: "768px" },
  { key: "lg", minWidth: "992px" },
  { key: "xl", minWidth: "1200px" },
  { key: "2xl", minWidth: "1440px" },
];

/* ---------------- media flex styles ---------------- */
const rowStyles = mediaLists.map((media) => {
  return css<IRowProps>`
    display: flex;
    @media (min-width: ${media.minWidth}) {
      flex-wrap: ${({ wrap }) =>
        typeof wrap === "object" ? wrap[media.key] : wrap ? wrap : "wrap"};
      flex-direction: ${({ direction }) =>
        typeof direction === "object"
          ? direction[media.key]
          : direction && direction};
      justify-content: ${({ content }) =>
        typeof content === "object" ? content[media.key] : content && content};
      align-items: ${({ align_items }) =>
        typeof align_items === "object"
          ? align_items[media.key]
          : align_items && align_items};
      align-content: ${({ align_content }) =>
        typeof align_content === "object"
          ? align_content[media.key]
          : align_content && align_content};
      gap: ${({ gap }) =>
        typeof gap === "object"
          ? `${!gap ? 0 : gap[media.key]}px`
          : `${gap}px`};
      row-gap: ${({ row_gap }) =>
        typeof row_gap === "object"
          ? `${!row_gap ? 0 : row_gap[media.key]}px`
          : `${row_gap}px`};
      column-gap: ${({ column_gap }) =>
        typeof column_gap === "object"
          ? `${!column_gap ? 0 : column_gap[media.key]}px`
          : `${column_gap}px`};
    }
  `;
});

/* ---------------- Row ---------------- */
export const Row = styled.div<IRowProps>`
  && {
    ${rowStyles}

    ${mediaLists.map((media) => {
      return css<IRowProps>`
        @media (min-width: ${media.minWidth}) {
          width: ${({ width }) =>
            typeof width === "object"
              ? width[media.key]
              : width
              ? width
              : "100%"};

          min-width: ${({ minWidth }) =>
            typeof minWidth === "object"
              ? minWidth[media.key]
              : minWidth
              ? minWidth
              : "auto"};

          height: ${({ height }) =>
            typeof height === "object"
              ? height[media.key]
              : height
              ? height
              : "auto"};

          background-color: ${({ backgroundColor }) =>
            typeof backgroundColor === "object"
              ? `var(--${backgroundColor[media.key]})`
              : backgroundColor
              ? `var(--${backgroundColor})`
              : "auto"};
          padding: ${({ padding }) =>
            typeof padding === "object"
              ? padding[media.key]
              : padding
              ? padding
              : "auto"};
          border-radius: ${({ borderRadius }) =>
            typeof borderRadius === "object"
              ? borderRadius[media.key]
              : borderRadius
              ? borderRadius
              : "auto"};
        }
      `;
    })}
  }
`;

/* ---------------- Column ---------------- */
// This function extracts the sizes for the media types defined in 'sizes'
function extractSizes(
  breakpoints: { key: TMedia; minWidth: string }[],
  sizes: { [K in TMedia]?: number }
) {
  return breakpoints
    .map((breakpoint) => ({
      key: breakpoint.key,
      minWidth: breakpoint.minWidth,
      size: sizes[breakpoint.key],
    }))
    .filter((breakpoint) => breakpoint.size !== undefined);
}
// Function to extract differences
function extractDifferences(
  breakpoints: { key: TMedia; minWidth: string }[],
  differences: { [K in TMedia]?: number }
) {
  let lastValidDifference = 0;
  return breakpoints.map((breakpoint) => {
    const difference = differences[breakpoint.key];
    if (difference !== undefined) {
      lastValidDifference = difference;
    }
    return {
      key: breakpoint.key,
      minWidth: breakpoint.minWidth,
      difference: lastValidDifference,
    };
  });
}

// styles
const columnStyles = css<IColumnProps>`
  ${({ size, difference }) => {
    const getWidth = (sizeValue: number | undefined) =>
      sizeValue ? `${(sizeValue / 12) * 100}%` : "0%";

    if (typeof size === "object" && typeof difference === "object") {
      const mediaFilter = extractSizes(mediaLists, size);
      return css`
        ${mediaFilter.map(
          (media) => css`
            @media (min-width: ${media.minWidth}) {
              width: calc(
                ${getWidth(media.size)} - ${difference[media.key] || 0}px
              );
            }
          `
        )}
      `;
    } else if (typeof size === "number" && typeof difference === "number") {
      return css`
        width: calc(${getWidth(size)} - ${difference}px);
      `;
    } else if (typeof size === "object" && typeof difference === "number") {
      const mediaFilter = extractSizes(mediaLists, size);
      return css`
        ${mediaFilter.map(
          (media) => css`
            @media (min-width: ${media.minWidth}) {
              width: calc(${getWidth(size[media.key])} - ${difference}px);
            }
          `
        )}
      `;
    }
    return "";
  }}
`;

export const Column = styled.div<IColumnProps>`
  && {
    ${rowStyles}
    ${columnStyles}
  }
`;
