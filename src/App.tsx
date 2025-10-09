/**
 * Main application entry point for the Georock application.
 * This file configures AWS Amplify services and sets up the application router.
 */

import { Amplify } from 'aws-amplify'
import '@aws-amplify/ui-react/styles.css'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import { AuthenticatedAppLayout } from './AppLayout'
import { demos } from './demos/index'

import Landing from './components/Landing'
import { DocumentationIndex } from './references'

/**
 * Configure AWS Amplify services using environment variables.
 * This sets up authentication with Amazon Cognito and GraphQL API access.
 * 
 * Note: Geo configuration is removed as the application uses native MapLibre
 * for map rendering instead of Amplify's built-in Geo capabilities.
 */
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_USERPOOLID,
      userPoolClientId: import.meta.env.VITE_USERPOOLCLIENTID,
      identityPoolId: import.meta.env.VITE_IDENTITYPOOLID,
      allowGuestAccess: false,
      loginWith: {
        username: true,
      },
    },
  },
  API: {
    GraphQL: {
      defaultAuthMode: 'userPool',
      endpoint: import.meta.env.VITE_AWSAPPSYNCAPIENDPOINT,
    },
  },
  // Removed Geo configuration as we're using native MapLibre
})
/**
 * Create the application router using React Router.
 * 
 * The router structure:
 * - Root path ('/') renders the AuthenticatedAppLayout which handles user authentication
 * - Index route renders the Landing component
 * - Dynamic routes for all demo applications from demos/index.tsx
 * - Dynamic routes for all documentation pages from references/index.tsx
 */
const Router = createBrowserRouter([
  {
    path: '/',
    element: <AuthenticatedAppLayout />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      ...demos.map(({ path, element }) => ({
        path,
        element,
      })),
      ...DocumentationIndex.map(({ path, element }) => ({
        path,
        element,
      })),
    ],
  },
])

/**
 * Main App component that renders the RouterProvider with the configured router.
 * This is the entry point for the React application.
 * 
 * @returns {JSX.Element} The rendered application with router
 */
export default function App() {
  return <RouterProvider router={Router} />
}
