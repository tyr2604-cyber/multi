import * as Maps from '../core/map.js';
import * as UI from '../core/ui.js';
import { toast } from '../core/ui.js';
import { Store } from '../core/store.js';

// Position: only while the person is online, at most once in 12 seconds
let watch,
  sentAt = 0,
  here = null,
  lock;
const startGeo = async () => {
  if (watch != null) return;
  here = await Maps.locate().catch(() => null);
  if (!here) toast('Without location the customer will not see you on the map. Allow it in settings.', true);
  else Store.api('pos', here).catch(() => {});
  follow();
};
const follow = () => {
  if (watch != null || !navigator.geolocation) return;
  watch = navigator.geolocation.watchPosition(
    p => {
      here = { lat: p.coords.latitude, lng: p.coords.longitude };
      if (Date.now() - sentAt > 12000) {
        sentAt = Date.now();
        Store.api('pos', here).catch(() => {});
        UI.draw();
      }
    },
    () => {},
    { enableHighAccuracy: true, maximumAge: 10000 },
  );
  navigator.wakeLock?.request('screen').then(
    l => (lock = l),
    () => {},
  );
};
const stopGeo = () => {
  if (watch != null) navigator.geolocation.clearWatch(watch);
  watch = null;
  lock?.release?.();
};

export { stopGeo, startGeo, here, watch, follow };
