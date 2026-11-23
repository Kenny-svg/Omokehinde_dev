export const deviceOrder = ["desktop", "laptop", "tablet", "iphone", "android", "iphone"] as const;

export type DeviceKind = (typeof deviceOrder)[number];

export type DeviceSpec = {
  label: string;
  screenW: number;
  screenH: number;
  chrome: boolean;
  notch: boolean;
  island: "dynamic" | "hole" | null;
  home: boolean;
};

export const deviceSpecs: Record<DeviceKind, DeviceSpec> = {
  desktop: {
    label: "iMac 24″",
    screenW: 2240,
    screenH: 1260,
    chrome: true,
    notch: false,
    island: null,
    home: false,
  },
  laptop: {
    label: "MacBook Pro 14″",
    screenW: 1512,
    screenH: 982,
    chrome: true,
    notch: true,
    island: null,
    home: false,
  },
  tablet: {
    label: "iPad Pro 11″",
    screenW: 834,
    screenH: 1210,
    chrome: true,
    notch: false,
    island: null,
    home: true,
  },
  iphone: {
    label: "iPhone 18 Pro Max",
    screenW: 440,
    screenH: 956,
    chrome: false,
    notch: false,
    island: "dynamic",
    home: true,
  },
  android: {
    label: "Galaxy S24 Ultra",
    screenW: 384,
    screenH: 832,
    chrome: false,
    notch: false,
    island: "hole",
    home: true,
  },
};

export function deviceKind(index: number): DeviceKind {
  return deviceOrder[index % deviceOrder.length];
}
