import { useRef, useEffect } from 'react';
import leaflet from 'leaflet';
import { Icon, LayerGroup } from 'leaflet';
import useMap from '../hooks/use-map';
import { URL_MARKER_DEFAULT, URL_MARKER_CURRENT } from '../const/const-map';
import type { TPoint, IPointsContainer, TCity } from '../types/types-mock';
import 'leaflet/dist/leaflet.css';
import { useAppSelector } from '../hooks';

type MapProps = {
  className: string;
  currentCity: TCity | undefined;
} & IPointsContainer;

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

function Map({ currentCity, points, className }: MapProps): JSX.Element {
  const selectedPoint = useAppSelector((state)=> state.selectedPoint);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef, currentCity);
  const markerLayer = useRef<LayerGroup>(leaflet.layerGroup());
  useEffect(() => {
    if (map && currentCity !== undefined) {
      map.setView([currentCity.location.latitude, currentCity.location.longitude], currentCity.location.zoom);
      markerLayer.current.addTo(map);
      markerLayer.current.clearLayers();
    }
  }, [currentCity, selectedPoint, map, markerLayer, points]);

  useEffect(() => {
    if (map) {
      const currentPoints: (TPoint | undefined)[] = points.filter((point) =>
        point.city.name === currentCity?.name
      );
      currentPoints.forEach((point) => {
        leaflet.marker({
          lat: point?.location.latitude || 0,
          lng: point?.location.longitude || 0
        }, {
          icon: (selectedPoint !== undefined && point?.title === selectedPoint.title)
            ? currentCustomIcon
            : defaultCustomIcon
        }).addTo(markerLayer.current);
      });
    }
  }, [map, points, selectedPoint, currentCity, markerLayer]);

  return <section className={className} ref={mapContainerRef}></section>;
}

export default Map;
