"use client";

import { Map as GoogleMap, Marker } from "@vis.gl/react-google-maps";

export default function Map() {
  const position = { lat: 12.9825, lng: 77.7125 };

  return (
    <GoogleMap
      defaultCenter={position}
      defaultZoom={15}
      mapId="brookfit_map"
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      style={{width: '100%', height: '100%'}}
    >
      <Marker position={position} />
    </GoogleMap>
  );
}
