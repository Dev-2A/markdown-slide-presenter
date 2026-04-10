import { useState, useCallback, useEffect } from "react";

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  const enterFullscreen = useCallback(async (element) => {
    try {
      if (element?.requestFullscreen) {
        await element.requestFullscreen();
      }
    } catch (err) {
      console.error("전체화면 전환 실패:", err);
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("전체화면 종료 실패:", err);
    }
  }, []);

  const toggleFullscreen = useCallback(
    async (element) => {
      if (isFullscreen) {
        await exitFullscreen();
      } else {
        await enterFullscreen(element);
      }
    },
    [isFullscreen, enterFullscreen, exitFullscreen],
  );

  return { isFullscreen, enterFullscreen, exitFullscreen, toggleFullscreen };
}
