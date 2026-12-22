import PropTypes from "prop-types";
import Map from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export default function BaseMap({ longitude, zoom, children }) {
  return (
    <Map
      initialViewState={{ latitude: 52.526, longitude, zoom }}
      mapStyle="mapbox://styles/mapbox/light-v9"
      mapboxAccessToken={MAPBOX_TOKEN}
    >
      {children}
    </Map>
  );
}

BaseMap.propTypes = {
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number.isRequired,
  children: PropTypes.node,
};
