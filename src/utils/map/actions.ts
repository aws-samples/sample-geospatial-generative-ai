/**
 * Map action utilities for the Georock application
 * 
 * This module provides functions for interacting with MapLibre maps, including:
 * - Drawing circles on the map
 * - Adding markers to the map
 * - Adding multiple markers with clustering
 * - Clearing map elements
 */

import { GeoJSONSourceSpecification, Map } from 'maplibre-gl'
import maplibregl from 'maplibre-gl'
import { Dispatch, SetStateAction } from 'react'

/**
 * Interface for managing UI state related to map interactions
 */
export interface PromptUIContext {
  /** Array of colors already used on the map (for visual consistency) */
  colorsUsed: string[]
  
  /** Currently selected marker, if any */
  selectedMarker?: any
  
  /** Array of functions that can remove markers when called */
  markers: (() => maplibregl.Marker)[]
}

/**
 * Creates a GeoJSON circle representation centered at the specified coordinates
 * 
 * This function generates a polygon approximating a circle on the map, taking into
 * account the Earth's curvature by adjusting the X distance based on latitude.
 * 
 * @param {number} latitude - Center latitude of the circle
 * @param {number} longitude - Center longitude of the circle
 * @param {number} radiusInKm - Radius of the circle in kilometers
 * @param {number} points - Number of points to use for the circle approximation (default: 64)
 * @returns {GeoJSONSourceSpecification} GeoJSON source specification for the circle
 */
var createGeoJSONCircle = (
  latitude: number,
  longitude: number,
  radiusInKm: number,
  points: number
) => {
  // Default to 64 points if not specified (more points = smoother circle)
  if (!points) points = 64

  var coords = {
    latitude,
    longitude,
  }

  var km = radiusInKm

  var ret = []
  // Calculate distance in longitude degrees, adjusting for latitude
  // (111.32 km per degree at the equator, adjusted by cosine of latitude)
  var distanceX = km / (111.32 * Math.cos((coords.latitude * Math.PI) / 180))
  // Calculate distance in latitude degrees (110.574 km per degree)
  var distanceY = km / 110.574

  var theta, x, y
  // Generate points around the circle
  for (var i = 0; i < points; i++) {
    theta = (i / points) * (2 * Math.PI)
    x = distanceX * Math.cos(theta)
    y = distanceY * Math.sin(theta)

    ret.push([coords.longitude + x, coords.latitude + y])
  }
  // Close the polygon by repeating the first point
  ret.push(ret[0])

  // Return as GeoJSON source specification
  return {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [ret],
          },
        },
      ],
    },
  } as GeoJSONSourceSpecification
}

/**
 * Draws a circle on the map with optional marker at the center
 * 
 * This function adds a circular area to the map and centers the map view on it.
 * If a name is provided, it also adds a marker at the center of the circle.
 * 
 * @param {Map} map - The MapLibre map instance
 * @param {Object} input - Circle parameters (radius, coordinates, and optional name/address)
 * @param {PromptUIContext} _uiContext - Current UI context
 * @param {Function} setUIContext - Function to update UI context
 * @param {Object} params - Additional parameters including color
 */
export const drawCircle = (
  map: Map,
  input: {
    radius: number
    latitude: number
    longitude: number
    name?: string
    address?: string
  },
  _uiContext: PromptUIContext,
  setUIContext: Dispatch<SetStateAction<PromptUIContext>>,
  params: { color: string }
) => {
  const { radius, latitude, longitude, name, address } = input
  
  // Add the circle as a fill layer to the map
  // Note: radius is converted from miles to kilometers (1.60934 conversion factor)
  map.addLayer({
    id: `circle-${longitude}-${latitude}-${radius}`,
    type: 'fill',
    source: createGeoJSONCircle(latitude, longitude, radius * 1.60934, 100),
    paint: {
      'fill-color': params.color,
      'fill-opacity': 0.3,
    },
  })
  
  // Center the map on the circle
  map.jumpTo({ center: [longitude, latitude] })
  
  // If a name is provided, add a marker at the center
  if (name) {
    drawMarker(
      map,
      { latitude, longitude, name, address },
      _uiContext,
      setUIContext,
      params
    )
  }
  
  // Update the UI context with the used color
  setUIContext((context) => ({
    ...context,
    colorsUsed: [...context.colorsUsed, params.color],
  }))
}

/**
 * Adds a single marker to the map with a popup
 * 
 * This function creates a marker at the specified coordinates, adds a popup with the name,
 * and centers the map view on the marker. It also sets up click handlers and updates the UI context.
 * 
 * @param {Map} map - The MapLibre map instance
 * @param {Object} input - Marker parameters (coordinates, name, and optional address)
 * @param {PromptUIContext} _uiContext - Current UI context
 * @param {Function} setUIContext - Function to update UI context
 * @param {Object} params - Additional parameters including color
 */
export const drawMarker = (
  map: Map,
  input: {
    latitude: number
    longitude: number
    name: string
    address: string | undefined
  },
  _uiContext: PromptUIContext,
  setUIContext: Dispatch<SetStateAction<PromptUIContext>>,
  params: { color: string }
) => {
  const {
    name,
    latitude,
    longitude,
  } = input
  
  // Create a new marker with the specified color
  const marker = new maplibregl.Marker({ color: params.color })
  
  // Create a popup with the marker name
  const popup = new maplibregl.Popup().setText(name)
  
  // Add the marker to the map, set its position, attach the popup, and show the popup
  marker
    .setLngLat([longitude, latitude])
    .addTo(map)
    .setPopup(popup)
    .togglePopup()
  
  // Center the map on the marker
  map.jumpTo({ center: [longitude, latitude] })

  // Add click event listener to the popup (currently empty handler)
  popup
    .getElement()
    .addEventListener('click', () => {})

  // Add click event listener to the marker to update selected marker in UI context
  marker.getElement().addEventListener('click', () => {
    setUIContext((context) => ({ ...context, selectedMarker: input }))
  })
  
  // Update UI context with the used color and add a function to remove the marker
  setUIContext((context) => ({
    ...context,
    colorsUsed: [...context.colorsUsed, params.color],
    markers: [...context.markers, () => marker.remove()],
  }))
}

/**
 * Adds multiple markers to the map with clustering support
 * 
 * This function adds a collection of markers to the map, with automatic clustering
 * for dense areas. It also adds individual markers with popups and click handlers.
 * 
 * @param {Map} map - The MapLibre map instance
 * @param {Array} markers - Array of marker objects with coordinates, names, and optional addresses
 * @param {PromptUIContext} _uiContext - Current UI context
 * @param {Function} setUIContext - Function to update UI context
 * @returns {Array} The original markers array
 */
export const drawMarkers = (
  map: Map,
  markers: {
    latitude: number
    longitude: number
    name: string
    address?: string
  }[],
  _uiContext: PromptUIContext,
  setUIContext: Dispatch<SetStateAction<PromptUIContext>>
) => {
  // Remove existing markers source and layers if they exist
  if (map.getSource('markers')) {
    if (map.getLayer('markers-points')) {
      map.removeLayer('markers-points')
    }
    if (map.getLayer('markers-cluster')) {
      map.removeLayer('markers-cluster')
    }
    if (map.getLayer('markers-count')) {
      map.removeLayer('markers-count')
    }
    map.removeSource('markers')
  }

  // Create a GeoJSON source with all markers
  const geojsonData = {
    type: 'FeatureCollection',
    features: markers.map(marker => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [marker.longitude, marker.latitude]
      },
      properties: {
        title: marker.name,
        address: marker.address || ''
      }
    }))
  };

  // Add the GeoJSON source to the map with clustering enabled
  map.addSource('markers', {
    type: 'geojson',
    data: geojsonData,
    cluster: true,              // Enable clustering
    clusterMaxZoom: 14,         // Maximum zoom level for clusters
    clusterRadius: 50           // Radius of each cluster
  });

  // Add a layer for the clusters with color and size based on point count
  map.addLayer({
    id: 'markers-cluster',
    type: 'circle',
    source: 'markers',
    filter: ['has', 'point_count'],  // Only show for points that are clusters
    paint: {
      // Color varies based on number of points in cluster
      'circle-color': [
        'step',
        ['get', 'point_count'],
        '#51bbd6',              // Default color (blue)
        100,                    // Threshold
        '#f1f075',              // Color for clusters with 100+ points (yellow)
        750,                    // Threshold
        '#f28cb1'               // Color for clusters with 750+ points (pink)
      ],
      // Size varies based on number of points in cluster
      'circle-radius': [
        'step',
        ['get', 'point_count'],
        20,                     // Default size
        100,                    // Threshold
        30,                     // Size for clusters with 100+ points
        750,                    // Threshold
        40                      // Size for clusters with 750+ points
      ]
    }
  });

  // Add a layer for the cluster counts (numbers inside clusters)
  map.addLayer({
    id: 'markers-count',
    type: 'symbol',
    source: 'markers',
    filter: ['has', 'point_count'],  // Only show for points that are clusters
    layout: {
      'text-field': '{point_count_abbreviated}',  // Show abbreviated count
      'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
      'text-size': 12
    }
  });

  // Add individual markers with popups
  markers.forEach((marker) => {
    const el = document.createElement('div');
    el.className = 'marker';

    // Create and add the marker to the map
    const markerObj = new maplibregl.Marker(el)
      .setLngLat([marker.longitude, marker.latitude])
      .addTo(map);

    // Add popup if marker has a name
    if (marker.name) {
      const popup = new maplibregl.Popup({ offset: 25 })
        .setText(marker.name + (marker.address ? `\n${marker.address}` : ''));

      markerObj.setPopup(popup);

      // Add click event to marker to update selected marker in UI context
      markerObj.getElement().addEventListener('click', () => {
        setUIContext((context) => ({ ...context, selectedMarker: marker }));
      });
    }

    // Store marker removal function in UI context
    setUIContext((context) => ({
      ...context,
      markers: [...context.markers, () => markerObj.remove()]
    }));
  });

  // Center map on first marker if available
  if (markers.length) {
    map.jumpTo({
      center: [markers[0].longitude, markers[0].latitude],
    });
  }

  return markers;
}

/**
 * Clears all markers and custom layers from the map
 * 
 * This function removes all markers and custom layers (circles and marker clusters)
 * from the map and resets the UI context.
 * 
 * @param {Map} map - The MapLibre map instance
 * @param {Object} _input - Input parameters (not used)
 * @param {PromptUIContext} _uiContext - Current UI context containing markers to remove
 * @param {Function} setUIContext - Function to update UI context
 * @param {Object} _params - Additional parameters (not used)
 */
export const clearMap = (
  map: Map,
  _input: {
    elements: string[]
  },
  _uiContext: PromptUIContext,
  setUIContext: Dispatch<SetStateAction<PromptUIContext>>,
  _params: { color: string }
) => {
  // Remove all markers by calling their removal functions
  _uiContext.markers.forEach((marker) => {
    marker()
  })
  
  // Reset the markers array in UI context
  setUIContext((context) => ({ ...context, markers: [] }))
  
  // Get all map layers and remove custom ones
  const layers = map?.getLayersOrder()
  layers?.forEach((l) => {
    // Remove circle and marker layers (identified by their ID prefixes)
    if (l.startsWith('circle-') || l.startsWith('markers')) map?.removeLayer(l)
  })
}

/**
 * Map of action names to their corresponding functions
 * 
 * This object maps action identifiers to their implementation functions,
 * allowing for dynamic dispatch of map actions based on string identifiers.
 * 
 * Available actions:
 * - draw_circle: Add a circle to the map
 * - draw_markers: Add multiple markers with clustering
 * - draw_marker: Add a single marker
 * - clear_map: Remove all custom elements from the map
 */
export const mapActions: {
  [key: string]: (
    map: Map,
    input: any,
    uiContext: PromptUIContext,
    setUIContext: Dispatch<SetStateAction<PromptUIContext>>,
    params: { color: string }
  ) => any
} = {
  draw_circle: drawCircle,
  draw_markers: drawMarkers,
  draw_marker: drawMarker,
  clear_map: clearMap,
}
