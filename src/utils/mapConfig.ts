/**
 * Configuration for MapLibre with Amazon Location Service v2
 * 
 * This module provides configuration settings and utilities for integrating
 * MapLibre GL JS with Amazon Location Service maps.
 */

/**
 * Get the map style URL for Amazon Location Service v2
 * 
 * This function constructs the appropriate map style URL based on environment variables.
 * It uses the API key, region, and map name from environment variables to create
 * a valid Amazon Location Service map style URL.
 * 
 * If the API key is not found, it falls back to a free MapTiler style as a placeholder.
 * 
 * @returns {string} The map style URL to use with MapLibre GL JS
 */
export function getMapStyleUrl(): string {
  // Get required configuration from environment variables
  const apiKey = import.meta.env.VITE_API_KEY
  const region = import.meta.env.VITE_AWSREGION
  const mapName = import.meta.env.VITE_MAPNAME

  // Fallback to MapTiler if API key is not available
  if (!apiKey) {
    console.warn('API Key not found, using MapTiler free style')
    return 'https://api.maptiler.com/maps/streets/style.json?key=get_your_own_OpIi9ZULNHzrESv6T2vL'
  }

  // Construct the Amazon Location Service map style URL
  console.log(`Using region: ${region}, map: ${mapName}`)
  return `https://maps.geo.${region}.amazonaws.com/v2/styles/Standard/descriptor?key=${apiKey}&color-scheme=Light`
}

/**
 * Default map configuration settings
 * 
 * This object defines the default map view and zoom constraints:
 * - center: Initial map center coordinates [longitude, latitude]
 * - zoom: Initial zoom level
 * - minZoom: Minimum allowed zoom level (prevents zooming out too far)
 * - maxZoom: Maximum allowed zoom level (prevents zooming in too far)
 */
export const defaultMapConfig = {
  center: [-122.3321, 47.6062], // Seattle coordinates [longitude, latitude]
  zoom: 12,                     // Initial zoom level (city level)
  minZoom: 2,                   // Minimum zoom (continent level)
  maxZoom: 18                   // Maximum zoom (building level)
}
