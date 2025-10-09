/**
 * Header Component
 * 
 * This module provides the application header with navigation controls,
 * branding, and user authentication options. It uses AWS Cloudscape Design
 * components for consistent styling with the rest of the application.
 */

import TopNavigation from '@cloudscape-design/components/top-navigation'
import { signOut } from 'aws-amplify/auth'

/**
 * Props for the Header component
 */
interface HeaderProps {
  /** Application title to display in the header */
  title: string;
  
  /** Optional function to handle user sign out (if not provided, default AWS Amplify signOut is used) */
  userSignOut?: () => void;
}

/**
 * Header component for the application
 * 
 * This component renders the top navigation bar with the application title,
 * external links to resources, and a sign out button. It handles authentication
 * state through AWS Amplify or a custom sign out function.
 * 
 * @param {HeaderProps} props - Component properties
 * @returns {JSX.Element} The rendered header component
 */
export const Header = ({ title, userSignOut }: HeaderProps) => {
  /**
   * Handle user sign out action
   * 
   * This function either calls the provided userSignOut function or falls back
   * to the default AWS Amplify signOut functionality. After signing out,
   * it reloads the page to reset the application state.
   */
  const handleSignOut = async () => {
    if (userSignOut) {
      // Use the provided sign out function if available
      userSignOut();
    } else {
      // Fall back to AWS Amplify's signOut
      try {
        await signOut();
        window.location.reload();
      } catch (error) {
        console.error('Error signing out:', error);
      }
    }
  };

  return (
    <TopNavigation
      identity={{
        href: '/',
        title,
      }}
      utilities={[
        {
          type: 'button',
          text: 'Amazon Location Samples',
          href: 'https://github.com/aws-samples/amazon-location-samples',
          external: true,
        },
        {
          type: 'button',
          text: 'Sign out',
          onClick: handleSignOut,
        },
      ]}
    />
  )
}
/**
 * Default export of the Header component
 */
export default Header
