import { THREE_CONFIG } from "../config";
import { BREAKPOINTS } from "@/core/constants/breakpoints";

export interface ResponsiveCameraSettings {
  fov: number;
  position: [number, number, number];
}

export function getResponsiveCameraSettings(windowWidth: number): ResponsiveCameraSettings {
  if (windowWidth <= BREAKPOINTS.mobile.max) {
    return {
      fov: THREE_CONFIG.camera.fov.mobile,
      position: THREE_CONFIG.camera.position.mobile,
    };
  }
  if (windowWidth <= BREAKPOINTS.tablet.max) {
    return {
      fov: THREE_CONFIG.camera.fov.tablet,
      position: THREE_CONFIG.camera.position.tablet,
    };
  }
  return {
    fov: THREE_CONFIG.camera.fov.desktop,
    position: THREE_CONFIG.camera.position.desktop,
  };
}
