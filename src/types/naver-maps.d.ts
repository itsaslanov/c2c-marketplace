// The small part of the Naver Maps JavaScript API v3 we use (src/components/maps/NaverMap.tsx).
// Loaded from oapi.map.naver.com at runtime; there is no official npm types package.
declare namespace naver.maps {
  class LatLng {
    constructor(lat: number, lng: number);
  }
  type MapOptions = {
    center: LatLng;
    zoom?: number;
    draggable?: boolean;
    pinchZoom?: boolean;
    scrollWheel?: boolean;
    keyboardShortcuts?: boolean;
    disableDoubleClickZoom?: boolean;
    zoomControl?: boolean;
    mapDataControl?: boolean;
    scaleControl?: boolean;
    logoControl?: boolean;
  };
  class Map {
    constructor(element: HTMLElement, options: MapOptions);
    setCenter(latlng: LatLng): void;
    setZoom(zoom: number, effect?: boolean): void;
    destroy(): void;
  }
  class Marker {
    constructor(options: { position: LatLng; map?: Map | null });
    setPosition(latlng: LatLng): void;
    setMap(map: Map | null): void;
  }
}

interface Window {
  naver?: { maps?: typeof naver.maps };
}
