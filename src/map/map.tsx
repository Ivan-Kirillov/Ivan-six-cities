import { useRef, useEffect } from 'react';
import leaflet from 'leaflet';
import { Icon, LayerGroup } from 'leaflet';
import useMap from '../hooks/use-map';
import { URL_MARKER_DEFAULT, URL_MARKER_CURRENT } from '../const/const-map';
import type { TOffer, IOffersContainer, TCity } from '../types/types-mock';
import 'leaflet/dist/leaflet.css';
import { useAppSelector } from '../hooks';

type MapProps = {
  className: string;
  currentCity: TCity | undefined;
} & IOffersContainer;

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

function Map({ currentCity, offers, className }: MapProps): JSX.Element {
  const hoverOffer = useAppSelector((state) => state.hoverOffer);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef, currentCity);
  const markerLayer = useRef<LayerGroup>(leaflet.layerGroup());
  useEffect(() => {
    if (map && currentCity !== undefined) {
      map.setView([currentCity.location.latitude, currentCity.location.longitude], currentCity.location.zoom);
      markerLayer.current.addTo(map);
      markerLayer.current.clearLayers();
    }
  }, [currentCity, hoverOffer, map, markerLayer, offers]);

  useEffect(() => {
    if (map) {
      const currentOffers: (TOffer | undefined)[] = offers.filter((offer) =>
        offer.city.name === currentCity?.name
      );
      currentOffers.forEach((offer) => {
        leaflet.marker({
          lat: offer?.location.latitude || 0,
          lng: offer?.location.longitude || 0
        }, {
          icon: (hoverOffer !== undefined && offer?.title === hoverOffer.title)
            ? currentCustomIcon
            : defaultCustomIcon
        }).addTo(markerLayer.current);
      });
    }
  }, [map, offers, hoverOffer, currentCity, markerLayer]);

  return <section className={className} ref={mapContainerRef}></section>;
}

export default Map;
