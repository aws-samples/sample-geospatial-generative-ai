/**
 * Map Component
 * 
 * This module provides a React component and utility function for rendering
 * and initializing MapLibre GL JS maps with Amazon Location Service integration.
 * The map component handles initialization, error handling, and cleanup.
 */

import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { getMapStyleUrl, defaultMapConfig } from '../utils/mapConfig'

/**
 * Props for the Map component
 */
interface MapProps {
  /** Longitude for the map center (defaults to Seattle) */
  centerLng?: number
  
  /** Latitude for the map center (defaults to Seattle) */
  centerLat?: number
  
  /** Initial zoom level (defaults to 12) */
  zoom?: number
  
  /** HTML ID for the map container element */
  containerId?: string
}

/**
 * React component for rendering a MapLibre GL JS map
 * 
 * This component initializes a map with Amazon Location Service integration,
 * adds navigation controls, and handles error states. It also ensures proper
 * cleanup when the component unmounts.
 * 
 * @param {MapProps} props - Component properties
 * @returns {JSX.Element} Map container div element
 */
export function Map({
  centerLng = defaultMapConfig.center[0],
  centerLat = defaultMapConfig.center[1],
  zoom = defaultMapConfig.zoom,
  containerId = 'map'
}: MapProps) {
  // Reference to the MapLibre map instance
  const mapRef = useRef<maplibregl.Map | null>(null)
  
  // Reference to the HTML container element
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Skip initialization if map already exists
    if (mapRef.current) return

    try {
      // Check for API key availability
      const apiKey = import.meta.env.VITE_API_KEY
      console.log('API Key available:', !!apiKey)
      
      // Get map style URL from configuration
      const mapStyle = getMapStyleUrl()
      console.log('Using map style URL:', mapStyle)
      
      // Initialize the map
      mapRef.current = new maplibregl.Map({
        container: mapContainerRef.current!,
        style: mapStyle,
        center: [centerLng, centerLat],
        zoom: zoom,
        minZoom: defaultMapConfig.minZoom,
        maxZoom: defaultMapConfig.maxZoom,
        transformRequest: (url, resourceType) => {
          console.log(`Transform request: ${resourceType} - ${url}`)
          // Add CORS headers for Amazon Location Service requests
          if (url.includes('amazonaws.com')) {
            return {
              url,
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
              }
            }
          }
          return { url }
        }
      })

      // Add navigation control (zoom in/out and rotation)
      mapRef.current.addControl(new maplibregl.NavigationControl(), 'top-right')
      
      // Add error handling for map load failures
      mapRef.current.on('error', (e) => {
        console.error('Map error:', e.error)
        // Display user-friendly error message on the map container
        if (mapContainerRef.current) {
          const errorDiv = document.createElement('div')
          errorDiv.style.position = 'absolute'
          errorDiv.style.top = '50%'
          errorDiv.style.left = '50%'
          errorDiv.style.transform = 'translate(-50%, -50%)'
          errorDiv.style.backgroundColor = 'rgba(255,255,255,0.8)'
          errorDiv.style.padding = '10px'
          errorDiv.style.borderRadius = '5px'
          errorDiv.style.color = 'red'
          errorDiv.style.zIndex = '1000'
          errorDiv.textContent = `Map error: ${e.error.message || 'Failed to load map'}`
          mapContainerRef.current.appendChild(errorDiv)
        }
      })
      
      // Log when map style is loaded successfully
      mapRef.current.on('style.load', () => {
        console.log('Map style loaded successfully')
      })
    } catch (error) {
      console.error('Error initializing map:', error)
    }

    // Clean up on unmount - remove the map to prevent memory leaks
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [centerLng, centerLat, zoom, containerId]) // Re-initialize if these props change

  // Render the map container div
  return <div id={containerId} ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
}

/**
 * Utility function to initialize a MapLibre map programmatically
 * 
 * This function can be used outside of React components to create a map instance.
 * It handles initialization with Amazon Location Service and adds basic controls.
 * 
 * @param {Object} options - Map initialization options
 * @param {number} [options.centerLng] - Longitude for map center
 * @param {number} [options.centerLat] - Latitude for map center
 * @param {number} [options.zoom] - Initial zoom level
 * @param {string} [options.container] - HTML element ID for the map container
 * @returns {Promise<maplibregl.Map>} Promise resolving to the initialized map instance
 * @throws {Error} If map initialization fails
 */
export async function initializeMap({
  centerLng = defaultMapConfig.center[0],
  centerLat = defaultMapConfig.center[1],
  zoom = defaultMapConfig.zoom,
  container = 'map'
}: {
  centerLng?: number
  centerLat?: number
  zoom?: number
  container?: string
}) {
  console.log('initializing map')
  
  try {
    // Check for API key availability
    const apiKey = import.meta.env.VITE_API_KEY
    console.log('API Key available:', !!apiKey)
    
    // Get map style URL from configuration
    const mapStyle = getMapStyleUrl()
    console.log('Using map style URL:', mapStyle)
    
    // Create and configure the map instance
    const map = new maplibregl.Map({
      container,
      style: mapStyle,
      center: [centerLng, centerLat],
      zoom,
      minZoom: defaultMapConfig.minZoom,
      maxZoom: defaultMapConfig.maxZoom,
      transformRequest: (url, resourceType) => {
        console.log(`Transform request: ${resourceType} - ${url}`)
        // Add CORS headers for Amazon Location Service requests
        if (url.includes('amazonaws.com')) {
          return {
            url,
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            }
          }
        }
        return { url }
      }
    })

    // Add navigation control (zoom in/out and rotation)
    map.addControl(new maplibregl.NavigationControl(), 'top-right')
    
    // Add error handling
    map.on('error', (e) => {
      console.error('Map error:', e.error)
    })
    
    // Log when map style is loaded successfully
    map.on('style.load', () => {
      console.log('Map style loaded successfully')
    })

    return map
  } catch (error) {
    console.error('Error initializing map:', error)
    throw error
  }
}
