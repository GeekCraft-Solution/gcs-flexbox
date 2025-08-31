import { TColors } from "../types";

export const defaultColors = {
  /* ---------- solid ----------*/
  "primary-50": "rgba(230, 243, 242, 1)",
  "primary-100": "rgba(176, 218, 216, 1)",
  "primary-200": "rgba(138, 200, 197, 1)",
  "primary-300": "rgba(85, 175, 170, 1)",
  "primary-400": "rgba(52, 159, 153, 1)",
  "primary-500": "rgba(1, 135, 128, 1)", // (Base)
  "primary-600": "rgba(1, 123, 116, 1)", // (Hover)
  "primary-700": "rgba(1, 96, 91, 1)", // (Active)
  "primary-800": "rgba(1, 74, 70, 1)",
  "primary-900": "rgba(0, 57, 54, 1)",

  "gray-50": "rgba(249, 250, 251, 1)",
  "gray-100": "rgba(242, 244, 247, 1)",
  "gray-200": "rgba(234, 236, 240, 1)",
  "gray-300": "rgba(208, 213, 221, 1)",
  "gray-400": "rgba(152, 162, 179, 1)",
  "gray-500": "rgba(102, 112, 133, 1)", // (Base)
  "gray-600": "rgba(71, 84, 103, 1)", //( Hover)
  "gray-700": "rgba(52, 64, 84, 1)", // (Active)
  "gray-800": "rgba(29, 41, 57, 1)",
  "gray-900": "rgba(16, 24, 40, 1)",

  // message and status colors
  "success-100": "rgba(212, 244, 226, 1)",
  "success-200": "rgba(169, 233, 197, 1)",
  "success-300": "rgba(126, 221, 169, 1)",
  "success-400": "rgba(83, 210, 140, 1)",
  "success-500": "rgba(40, 199, 111, 1)", // (Base)
  "success-600": "rgba(36, 179, 100, 1)", // (Hover)
  "success-700": "rgba(34, 169, 94, 1)", // (Active)
  "success-800": "rgba(32, 159, 89, 1)",
  "success-900": "rgba(30, 149, 83, 1)",

  "danger-100": "rgba(251, 221, 221, 1)",
  "danger-200": "rgba(247, 187, 187, 1)",
  "danger-300": "rgba(242, 152, 153, 1)",
  "danger-400": "rgba(238, 118, 119, 1)",
  "danger-500": "rgba(234, 84, 85, 1)", // (Base)
  "danger-600": "rgba(211, 76, 77, 1)", // (Hover)
  "danger-700": "rgba(199, 71, 72, 1)", // (Active)
  "danger-800": "rgba(187, 67, 68, 1)",
  "danger-900": "rgba(175, 63, 64, 1)",

  "warning-100": "rgba(255, 236, 217, 1)",
  "warning-200": "rgba(255, 217, 180, 1)",
  "warning-300": "rgba(255, 197, 142, 1)",
  "warning-400": "rgba(255, 178, 105, 1)",
  "warning-500": "rgba(255, 159, 67, 1)", // (Base)
  "warning-600": "rgba(230, 143, 60, 1)", // (Hover)
  "warning-700": "rgba(217, 135, 57, 1)", // (Active)
  "warning-800": "rgba(204, 127, 54, 1)",
  "warning-900": "rgba(191, 119, 50, 1)",

  // extra colors
  "extra-orange": "rgba(255, 99, 50, 1)",
  "extra-white": "rgba(255, 255, 255, 1)",

  /* ---------- common ---------- */
  // typography
  "typography-heading": "rgba(24, 28, 50, 1)",
  "typography-body": "rgba(63, 66, 84, 1)",
  "typography-muted": "rgba(126, 130, 153, 1)",
  "typography-placeholder": "rgba(161, 165, 183, 1)",
  // opacity
  "opacity-primary8": "rgba(1, 135, 128, 0,08)",
  "opacity-primary16": "rgba(1, 135, 128, 0.016)",
  "opacity-primary24": "rgba(1, 135, 128, 0.024)",
  "opacity-primary32": "rgba(1, 135, 128, 0.032)",
  "opacity-primary40": "rgba(1, 135, 128, 0.4)",
  "opacity-primary48": "rgba(1, 135, 128, 0.48)",

  "opacity-gray8": "rgba(102, 112, 133, 0,08)",
  "opacity-gray16": "rgba(102, 112, 133, 0.016)",
  "opacity-gray24": "rgba(102, 112, 133, 0.024)",
  "opacity-gray32": "rgba(102, 112, 133, 0.032)",
  "opacity-gray40": "rgba(102, 112, 133, 0.4)",
  "opacity-gray48": "rgba(102, 112, 133, 0.48)",

  "opacity-success8": "rgba(40, 199, 111, 0,08)",
  "opacity-success16": "rgba(40, 199, 111, 0.016)",
  "opacity-success24": "rgba(40, 199, 111, 0.024)",
  "opacity-success32": "rgba(40, 199, 111, 0.032)",
  "opacity-success40": "rgba(40, 199, 111, 0.4)",
  "opacity-success48": "rgba(40, 199, 111, 0.48)",

  "opacity-warning8": "rgba(255, 159, 67, 0,08)",
  "opacity-warning16": "rgba(255, 159, 67, 0.016)",
  "opacity-warning24": "rgba(255, 159, 67, 0.024)",
  "opacity-warning32": "rgba(255, 159, 67, 0.032)",
  "opacity-warning40": "rgba(255, 159, 67, 0.4)",
  "opacity-warning48": "rgba(255, 159, 67, 0.48)",

  "opacity-danger8": "rgba(234, 84, 85, 0,08)",
  "opacity-danger16": "rgba(234, 84, 85, 0.016)",
  "opacity-danger24": "rgba(234, 84, 85, 0.024)",
  "opacity-danger32": "rgba(234, 84, 85, 0.032)",
  "opacity-danger40": "rgba(234, 84, 85, 0.4)",
  "opacity-danger48": "rgba(234, 84, 85, 0.48)",

  "opacity-extra-tableStriped": "rgba(75, 70, 92, 0.029999999329447746)",
  "opacity-extra-dark16": "rgba(75, 75, 75, 0.1599999964237213)",
  "opacity-extra-overlay": "rgba(75, 70, 92, 0.6800000071525574)",

  // gradient
  "gradient-main":
    "linear-gradient(90deg, rgba(1, 135, 128, 1) 0%, rgba(0, 215, 203, 1) 100%)",
  "gradient-Success":
    "linear-gradient(90deg, rgba(40, 199, 111, 1) 0%, rgba(72, 218, 137, 1) 100%)",
  "gradient-Danger":
    "linear-gradient(90deg, rgba(234, 84, 85, 1) 0%, rgba(240, 129, 130, 1) 100%)",
  "gradient-Warning":
    "linear-gradient(90deg, rgba(255, 159, 67, 1) 0%, rgba(255, 185, 118, 1) 100%)",
};

interface CustomColors {
  [key: string]: string;
}

export const mergeColors = (customColors: CustomColors): Record<TColors, string> => {
  return {
    ...defaultColors,
    ...customColors,
  };
};