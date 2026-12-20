import { useEffect } from "react";
import { cursorScrollController } from "./CursorScrollController";
import { useModal } from "@/presentation/providers/ModalProvider";

export function useCursorScroll(isReducedMotion: boolean = false) {
  const { isProjectModalOpen } = useModal();

  useEffect(() => {
    cursorScrollController.setModalOpen(isProjectModalOpen);
  }, [isProjectModalOpen]);

  useEffect(() => {
    cursorScrollController.init(isReducedMotion);

    return () => {
      cursorScrollController.destroy();
    };
  }, [isReducedMotion]);
}

