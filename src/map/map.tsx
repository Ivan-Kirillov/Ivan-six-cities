import { useRef, useEffect } from 'react';
import { Icon, LayerGroup } from 'leaflet';
import useMap from '../hooks/use-map';
import { TPointsCity, TPoint } from '../types/types-mock';
import { URL_MARKER_DEFAULT, URL_MARKER_CURRENT } from '../const';
import 'leaflet/dist/leaflet.css';
import leaflet from 'leaflet';

type MapProps = {
  selectedPoint?: TPoint | undefined;
  className: string;
} & TPointsCity;

const defaultCustomIcon = new Icon({
  iconUrl: URL_MARKER_DEFAULT,
  iconSize: [40, 40],
  iconAnchor: [20, 40]
});

const currentCustomIcon = new Icon({
  iconUrl: URL_MARKER_CURRENT,
  iconSize: [40, 40],
  iconAnchor: [20, 40]
});

function Map({ city, points, selectedPoint, className }: MapProps): JSX.Element {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef, city);
  const markerLayer = useRef<LayerGroup>(leaflet.layerGroup());

  useEffect(() => {
    if (map) {
      map.setView([city.lat, city.lng], city.zoom);
      markerLayer.current.addTo(map);
      markerLayer.current.clearLayers();
    }
  }, [city, map]);

  useEffect(() => {
    if (map) {
      points.forEach((point) => {
        leaflet.marker({
          lat: point.lat,
          lng: point.lng
        }, {
          icon: (selectedPoint !== undefined && point.title === selectedPoint.title)
            ? currentCustomIcon
            : defaultCustomIcon
        }).addTo(markerLayer.current);
      });
    }
  }, [map, points, selectedPoint]);

  return <section className={className} ref={mapContainerRef}></section>;
}

export default Map;
