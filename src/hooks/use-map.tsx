import { useEffect, useState, MutableRefObject, useRef } from 'react';
import { Map, TileLayer } from 'leaflet';
import { TILE_LAYER_URL_PATTERN, TILE_LAYER_ATTRIBUTION } from '../const/const-map';
import type { TCity } from '../types/types-mock';

function useMap(
  mapRef: MutableRefObject<HTMLElement | null>,
  city: TCity | undefined
): Map | null {
  const [map, setMap] = useState<Map | null>(null);
  const isRenderedRef = useRef<boolean>(false);

  useEffect(() => {
    if (mapRef.current !== null && !isRenderedRef.current && city) {
      const instanceMap = new Map(mapRef.current, {
        center: {
          lat: city.location.latitude,
          lng: city.location.longitude
        },
        zoom: city.location.zoom
      });

      const layer = new TileLayer(
        TILE_LAYER_URL_PATTERN,
        {
          attribution:
            TILE_LAYER_ATTRIBUTION
        }
      );

      instanceMap.addLayer(layer);

      setMap(instanceMap);
      isRenderedRef.current = true;
    }
  }, [mapRef, city]);

  return map;
}

export default useMap;
