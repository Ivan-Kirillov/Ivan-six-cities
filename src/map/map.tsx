import { useRef, useEffect } from 'react';
import { Icon, LayerGroup } from 'leaflet';
import useMap from '../hooks/use-map';
import { TPoint, TPointsContainer, TCity } from '../types/types-mock';
import { URL_MARKER_DEFAULT, URL_MARKER_CURRENT } from '../const';
import 'leaflet/dist/leaflet.css';
import leaflet from 'leaflet';

type MapProps = {
  selectedPoint?: TPoint | undefined;
  className: string;
  currentCity: TCity;
} & TPointsContainer;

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

function Map({ currentCity, points, selectedPoint, className }: MapProps): JSX.Element {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef, currentCity);
  const markerLayer = useRef<LayerGroup>(leaflet.layerGroup());

  useEffect(() => {
    // console.log('Смена карты');
    // console.log(currentCity);
    if (map) {
      map.setView([currentCity.location.latitude, currentCity.location.longitude], currentCity.location.zoom);
      markerLayer.current.addTo(map);
      markerLayer.current.clearLayers();
    }
  }, [currentCity, selectedPoint, map]);

  useEffect(() => {
    if (map) {
      const currentPoints: (TPoint | undefined)[] = points.map((point) => {
        if(point.city.name === currentCity.name) {
          return point;
        }
      });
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
  }, [map, points, selectedPoint, currentCity]);

  return <section className={className} ref={mapContainerRef}></section>;
}

export default Map;
