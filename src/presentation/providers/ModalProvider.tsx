"use client";

import React, { createContext, useContext, useState } from "react";
import { ProjectModal } from "@/presentation/components/common/ProjectModal";

interface ModalContextType {
  isProjectModalOpen: boolean;
  openProjectModal: () => void;
  closeProjectModal: () => void;
}

const ModalContext = createContext<ModalContextType>({
  isProjectModalOpen: false,
  openProjectModal: () => {},
  closeProjectModal: () => {},
});

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const openProjectModal = () => setIsProjectModalOpen(true);
  const closeProjectModal = () => setIsProjectModalOpen(false);

  return (
    <ModalContext.Provider value={{ isProjectModalOpen, openProjectModal, closeProjectModal }}>
      {children}
      <ProjectModal isOpen={isProjectModalOpen} onClose={closeProjectModal} />
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
