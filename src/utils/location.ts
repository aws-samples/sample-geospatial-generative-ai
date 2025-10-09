/**
 * Location utilities for MapLibre integration
 * 
 * This module provides helper functions for working with MapLibre GL JS maps,
 * including creating markers and popups, navigating to locations, and managing
 * GeoJSON data sources. These utilities simplify common map operations used
 * throughout the Georock application.
 */

import maplibregl from 'maplibre-gl'

/**
 * Creates a marker on the map
 * @param map MapLibre GL map instance
 * @param longitude Longitude coordinate
 * @param latitude Latitude coordinate
 * @param color Marker color (optional)
 * @returns MapLibre marker instance
 */
export function createMarker(
  map: maplibregl.Map,
  longitude: number,
  latitude: number,
  color = '#FF0000'
): maplibregl.Marker {
  const marker = new maplibregl.Marker({ color })
    .setLngLat([longitude, latitude])
    .addTo(map)
  
  return marker
}

/**
 * Creates a popup on the map
 * @param map MapLibre GL map instance
 * @param longitude Longitude coordinate
 * @param latitude Latitude coordinate
 * @param content HTML content for the popup
 * @returns MapLibre popup instance
 */
export function createPopup(
  map: maplibregl.Map,
  longitude: number,
  latitude: number,
  content: string
): maplibregl.Popup {
  const popup = new maplibregl.Popup({ closeOnClick: false })
    .setLngLat([longitude, latitude])
    .setHTML(content)
    .addTo(map)
  
  return popup
}

/**
 * Fly to a specific location on the map
 * @param map MapLibre GL map instance
 * @param longitude Longitude coordinate
 * @param latitude Latitude coordinate
 * @param zoom Zoom level
 */
export function flyTo(
  map: maplibregl.Map,
  longitude: number,
  latitude: number,
  zoom = 14
): void {
  map.flyTo({
    center: [longitude, latitude],
    zoom,
    essential: true
  })
}

/**
 * Add a GeoJSON source to the map
 * @param map MapLibre GL map instance
 * @param id Source ID
 * @param data GeoJSON data
 */
export function addGeoJSONSource(
  map: maplibregl.Map,
  id: string,
  data: GeoJSON.FeatureCollection
): void {
  if (map.getSource(id)) {
    (map.getSource(id) as maplibregl.GeoJSONSource).setData(data)
  } else {
    map.addSource(id, {
      type: 'geojson',
      data
    })
  }
}
