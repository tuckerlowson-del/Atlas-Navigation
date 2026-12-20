import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

// Single native location bridge for the Atlas web application.
window.AtlasNativeLocation = {
  isNative: () => Capacitor.isNativePlatform(),
  checkPermissions: () => Geolocation.checkPermissions(),
  requestPermissions: () => Geolocation.requestPermissions(),
  getCurrentPosition: (options) => Geolocation.getCurrentPosition(options),
  watchPosition: (options, callback) => Geolocation.watchPosition(options, callback),
  clearWatch: (watchId) => Geolocation.clearWatch({ id: watchId })
};
