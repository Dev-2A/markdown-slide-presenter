import { useState, useCallback, useMemo } from "react";
import {
  EDITOR_THEMES,
  SLIDE_THEMES,
  DEFAULT_EDITOR_THEME,
  DEFAULT_SLIDE_THEME,
} from "../data/themes";

export function useTheme() {
  const [editorThemeId, setEditorThemeId] = useState(() => {
    return localStorage.getItem("msp-editor-theme") || DEFAULT_EDITOR_THEME;
  });

  const [slideThemeId, setSlideThemeId] = useState(() => {
    return localStorage.getItem("msp-slide-theme") || DEFAULT_SLIDE_THEME;
  });

  const setEditorTheme = useCallback((id) => {
    setEditorThemeId(id);
    localStorage.setItem("msp-editor-theme", id);
  }, []);

  const setSlideTheme = useCallback((id) => {
    setSlideThemeId(id);
    localStorage.setItem("msp-slide-theme", id);
  }, []);

  const editorTheme = useMemo(
    () => EDITOR_THEMES[editorThemeId] || EDITOR_THEMES[DEFAULT_EDITOR_THEME],
    [editorThemeId],
  );
  const slideTheme = useMemo(
    () => SLIDE_THEMES[slideThemeId] || SLIDE_THEMES[DEFAULT_SLIDE_THEME],
    [slideThemeId],
  );

  return {
    editorTheme,
    slideTheme,
    editorThemeId,
    slideThemeId,
    setEditorTheme,
    setSlideTheme,
    editorThemes: EDITOR_THEMES,
    slideThemes: SLIDE_THEMES,
  };
}
