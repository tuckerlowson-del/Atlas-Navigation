import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

// Explicit Capacitor 7 bridge used by the original Atlas page.
window.AtlasNativeLocation = {
  isNative: () => Capacitor.isNativePlatform(),
  requestPermissions: () => Geolocation.requestPermissions(),
  watchPosition: (options, callback) => Geolocation.watchPosition(options, callback),
  clearWatch: (watchId) => Geolocation.clearWatch({ id: watchId })
};
