export const THREE_CONFIG = {
  camera: {
    fov: {
      desktop: 45,
      tablet: 50,
      mobile: 60,
    },
    near: 0.1,
    far: 1000,
    position: {
      desktop: [0, 0, 5] as [number, number, number],
      tablet: [0, 0, 6] as [number, number, number],
      mobile: [0, 0, 7.5] as [number, number, number],
    },
  },
  render: {
    clearColor: "#050814",
    alpha: true,
  },
} as const;

export type ThreeConfig = typeof THREE_CONFIG;
