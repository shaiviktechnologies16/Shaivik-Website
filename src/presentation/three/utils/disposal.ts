import * as THREE from "three";

export function disposeObject(object: THREE.Object3D): void {
  if (!object) return;

  object.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;

      if (mesh.geometry) {
        mesh.geometry.dispose();
      }

      if (mesh.material) {
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(disposeMaterial);
        } else {
          disposeMaterial(mesh.material);
        }
      }
    }
  });
}

export function disposeMaterial(material: THREE.Material): void {
  if (!material) return;

  Object.keys(material).forEach((key) => {
    const value = (material as unknown as Record<string, unknown>)[key];
    if (
      value &&
      typeof value === "object" &&
      "isTexture" in value &&
      (value as THREE.Texture).isTexture
    ) {
      (value as THREE.Texture).dispose();
    }
  });

  material.dispose();
}
