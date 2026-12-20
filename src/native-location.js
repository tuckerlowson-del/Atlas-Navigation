import { Capacitor, registerPlugin } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import { LocalNotifications } from "@capacitor/local-notifications";

const BackgroundGeolocation = registerPlugin("BackgroundGeolocation");

// Native location bridge shared by Atlas foreground and active-navigation flows.
window.AtlasNativeLocation = {
  isNative: () => Capacitor.isNativePlatform(),
  checkPermissions: () => Geolocation.checkPermissions(),
  requestPermissions: () => Geolocation.requestPermissions(),
  getCurrentPosition: (options) => Geolocation.getCurrentPosition(options),
  watchPosition: (options, callback) => Geolocation.watchPosition(options, callback),
  clearWatch: (watchId) => Geolocation.clearWatch({ id: watchId }),
  checkNotificationPermissions: () => LocalNotifications.checkPermissions(),
  requestNotificationPermissions: () => LocalNotifications.requestPermissions(),
  addBackgroundWatcher: (options, callback) => BackgroundGeolocation.addWatcher(options, callback),
  removeBackgroundWatcher: (watchId) => BackgroundGeolocation.removeWatcher({ id: watchId })
};
