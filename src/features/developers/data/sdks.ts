export interface SdkItem {
  id: string;
  name: string;
  version: string;
  icon: string;
}

export const SDK_ITEMS: SdkItem[] = [
  { id: "flutter", name: "FLUTTER / DART SDK", version: "V3.0", icon: "flutter" },
  { id: "python", name: "PYTHON SDK", version: "V2.4", icon: "python" },
  { id: "node", name: "NODE / TS SDK", version: "V1.9", icon: "node" },
  { id: "go", name: "GO LANG SDK", version: "V1.2", icon: "go" },
];

