import type { StarlightUserConfig } from "@astrojs/starlight/types";

type ExpressiveCodeConfig = Exclude<
  NonNullable<StarlightUserConfig["expressiveCode"]>,
  boolean
>;

interface Palette {
  background: string;
  foreground: string;
  comment: string;
  keyword: string;
  string: string;
  number: string;
  type: string;
  function: string;
  property: string;
  attribute: string;
  preprocessor: string;
}

/** Syntax colors modeled on Xcode's default light and dark themes. */
function xcodeTheme(name: string, type: "light" | "dark", p: Palette) {
  return {
    name,
    type,
    colors: {
      "editor.background": p.background,
      "editor.foreground": p.foreground,
    },
    settings: [
      { settings: { foreground: p.foreground, background: p.background } },
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: p.comment },
      },
      {
        scope: [
          "keyword",
          "storage",
          "storage.type",
          "storage.modifier",
          "constant.language",
        ],
        settings: { foreground: p.keyword, fontStyle: "bold" },
      },
      {
        scope: ["keyword.operator", "punctuation", "meta.brace"],
        settings: { foreground: p.foreground, fontStyle: "" },
      },
      {
        scope: [
          "string",
          "string.quoted",
          "constant.other.symbol",
          "markup.inline.raw",
        ],
        settings: { foreground: p.string },
      },
      {
        scope: [
          "constant.numeric",
          "constant.character",
          "constant.other.boolean",
        ],
        settings: { foreground: p.number },
      },
      {
        scope: [
          "entity.name.type",
          "entity.name.class",
          "support.type",
          "support.class",
          "entity.name.tag",
        ],
        settings: { foreground: p.type },
      },
      {
        scope: [
          "entity.name.function",
          "support.function",
          "variable.function",
          "meta.function-call",
        ],
        settings: { foreground: p.function },
      },
      {
        scope: [
          "support.type.property-name",
          "meta.object-literal.key",
          "variable.other.property",
          "variable.other.key",
          "entity.name.section",
          "variable.other.constant",
        ],
        settings: { foreground: p.property },
      },
      {
        scope: [
          "entity.other.attribute-name",
          "meta.attribute",
          "variable.parameter",
        ],
        settings: { foreground: p.attribute },
      },
      {
        scope: [
          "meta.preprocessor",
          "keyword.control.directive",
          "entity.name.function.preprocessor",
        ],
        settings: { foreground: p.preprocessor },
      },
      {
        scope: ["markup.heading", "markup.bold"],
        settings: { fontStyle: "bold" },
      },
      { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
      { scope: ["markup.deleted"], settings: { foreground: p.string } },
      { scope: ["markup.inserted"], settings: { foreground: p.property } },
    ],
  };
}

export const xcodeLight = xcodeTheme("apple-xcode-light", "light", {
  background: "#f5f5f7",
  foreground: "#1d1d1f",
  comment: "#6c7684",
  keyword: "#9e257c",
  string: "#b83227",
  number: "#2454c4",
  type: "#5e35a8",
  function: "#1f5e99",
  property: "#236b6e",
  attribute: "#8a5a10",
  preprocessor: "#7a4424",
});

export const xcodeDark = xcodeTheme("apple-xcode-dark", "dark", {
  background: "#2c2c2e",
  foreground: "#f5f5f7",
  comment: "#7d8590",
  keyword: "#f281b4",
  string: "#f08c7a",
  number: "#d8c77a",
  type: "#c5a6f5",
  function: "#88c0f8",
  property: "#6ec4b4",
  attribute: "#d4a26a",
  preprocessor: "#e89c5a",
});

/**
 * Apple code listings are calm, hairline-framed panels. Colors come from theme tokens so
 * code follows the page palette and any token a consumer overrides.
 */
const styleOverrides = {
  borderWidth: "1px",
  borderRadius: "var(--apple-radius-panel)",
  borderColor: "var(--apple-hairline)",
  codeBackground: "var(--apple-code-background)",
  codeFontFamily: "var(--apple-font-mono)",
  codeFontSize: "0.84375rem",
  codeLineHeight: "1.65",
  codePaddingBlock: "0.9375rem",
  codePaddingInline: "1.125rem",
  uiFontFamily: "var(--apple-font-sans)",
  uiFontSize: "0.8125rem",
  focusBorder: "var(--apple-link)",
  scrollbarThumbColor: "var(--apple-hairline-strong)",
  textMarkers: {
    lineMarkerAccentWidth: "0.1875rem",
    markBackground: "color-mix(in srgb, var(--apple-link) 10%, transparent)",
    markBorderColor: "color-mix(in srgb, var(--apple-link) 45%, transparent)",
    insBackground: "color-mix(in srgb, var(--apple-success) 10%, transparent)",
    insBorderColor: "color-mix(in srgb, var(--apple-success) 48%, transparent)",
    insDiffIndicatorColor: "var(--apple-success)",
    delBackground: "color-mix(in srgb, var(--apple-danger) 9%, transparent)",
    delBorderColor: "color-mix(in srgb, var(--apple-danger) 45%, transparent)",
    delDiffIndicatorColor: "var(--apple-danger)",
  },
  frames: {
    shadowColor: "transparent",
    frameBoxShadowCssValue: "none",
    editorBackground: "var(--apple-code-background)",
    editorTabBarBackground:
      "color-mix(in srgb, var(--apple-fill-secondary) 70%, var(--apple-code-background))",
    editorTabBarBorderColor: "transparent",
    editorTabBarBorderBottomColor: "var(--apple-hairline)",
    editorActiveTabBackground:
      "color-mix(in srgb, var(--apple-fill-secondary) 70%, var(--apple-code-background))",
    editorActiveTabForeground: "var(--apple-secondary-foreground)",
    editorActiveTabBorderColor: "transparent",
    editorActiveTabIndicatorHeight: "0px",
    editorActiveTabIndicatorTopColor: "transparent",
    editorActiveTabIndicatorBottomColor: "transparent",
    editorTabBorderRadius: "0px",
    editorTabsMarginInlineStart: "0.375rem",
    terminalBackground: "var(--apple-code-background)",
    terminalTitlebarBackground:
      "color-mix(in srgb, var(--apple-fill-secondary) 70%, var(--apple-code-background))",
    terminalTitlebarForeground: "var(--apple-secondary-foreground)",
    terminalTitlebarBorderBottomColor: "var(--apple-hairline)",
    terminalTitlebarDotsForeground: "var(--apple-tertiary-foreground)",
    terminalTitlebarDotsOpacity: "0.35",
    inlineButtonBackground: "var(--apple-surface-elevated)",
    inlineButtonForeground: "var(--apple-secondary-foreground)",
    inlineButtonBorder: "var(--apple-hairline-strong)",
    inlineButtonBorderOpacity: "1",
    inlineButtonBackgroundIdleOpacity: "0.9",
    inlineButtonBackgroundHoverOrFocusOpacity: "1",
    inlineButtonBackgroundActiveOpacity: "1",
    tooltipSuccessBackground: "var(--apple-success)",
    tooltipSuccessForeground: "#fff",
  },
};

/** Merge the theme's Expressive Code defaults beneath the consumer's own configuration. */
export function expressiveCodeConfig(
  user: StarlightUserConfig["expressiveCode"]
): StarlightUserConfig["expressiveCode"] {
  if (user === false) return false;
  const config: ExpressiveCodeConfig = user === true || !user ? {} : user;
  const userStyles = (config.styleOverrides ?? {}) as Record<
    string,
    unknown
  > & {
    frames?: Record<string, unknown>;
    textMarkers?: Record<string, unknown>;
  };
  return {
    themes: [xcodeDark, xcodeLight],
    // Shell snippets render as plain code listings rather than empty terminal windows.
    // Use `frame="terminal"` on a block, or set `defaultProps`, to restore the window chrome.
    defaultProps: {
      overridesByLang: {
        "ansi,bash,sh,shell,shellscript,shellsession,zsh,fish,powershell,ps,ps1":
          { frame: "code" },
      },
    },
    ...config,
    styleOverrides: {
      ...styleOverrides,
      ...userStyles,
      frames: { ...styleOverrides.frames, ...userStyles.frames },
      textMarkers: { ...styleOverrides.textMarkers, ...userStyles.textMarkers },
    },
  } as ExpressiveCodeConfig;
}
