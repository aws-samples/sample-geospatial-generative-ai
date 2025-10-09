/**
 * Side Navigation Component
 * 
 * This module provides the application's side navigation menu, displaying
 * links to available demos and handling navigation between routes.
 * It uses AWS Cloudscape Design components for consistent styling.
 */

import {
  SideNavigation,
  SideNavigationProps,
} from '@cloudscape-design/components'
import { useLocation, useNavigate } from 'react-router-dom'

import { demos } from '../demos'

/**
 * Extended interface for navigation links to include custom event handling
 */
interface ExtendedLink extends SideNavigationProps.Link {
  /** Custom handler for link click events */
  onFollow?: (e: React.MouseEvent) => boolean;
}

/**
 * Extended interface for navigation header to include custom event handling
 */
interface ExtendedHeader extends SideNavigationProps.Header {
  /** Custom handler for header click events */
  onFollow?: (e: React.MouseEvent) => boolean;
}

/**
 * Side navigation component for the Georock application
 * 
 * This component renders the side navigation menu with links to all available demos.
 * It handles client-side navigation using React Router and highlights the active route.
 * 
 * @returns {JSX.Element} The rendered side navigation component
 */
export const GeorockSideNavigation = () => {
  // Hook for programmatic navigation
  const navigate = useNavigate();
  
  // Create navigation items for all demos
  const demoNavItems = demos.map(i => {
    // Create a custom onClick handler for each navigation item
    const navItem = {...i.navigationItem} as ExtendedLink;
    const originalHref = navItem.href;
    
    // Override the default link behavior to use React Router navigation
    navItem.onFollow = (e: React.MouseEvent) => {
      e.preventDefault();
      navigate(originalHref || '/');
      return false;
    };
    return navItem;
  });

  // Use demo items as the navigation items
  const navItems: SideNavigationProps.Item[] = demoNavItems;
  
  // Get current location to highlight the active navigation item
  const currentLocation = useLocation()
  const activeHref = currentLocation.pathname

  return (
    <SideNavigation
      header={{ 
        href: '/', 
        text: `Geospatial GenAI Demos`,
        // Custom handler for the header to navigate to home
        onFollow: (e: React.MouseEvent) => {
          e.preventDefault();
          navigate('/');
          return false;
        }
      } as ExtendedHeader}
      items={navItems}
      activeHref={activeHref}
    />
  )
}
