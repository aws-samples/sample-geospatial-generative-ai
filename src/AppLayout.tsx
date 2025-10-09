/**
 * AppLayout.tsx
 * 
 * This file defines the main layout components for the Georock application.
 * It includes the authenticated layout wrapper and the main application layout
 * with navigation, header, and content areas.
 */

import { Dispatch, SetStateAction, useState } from 'react'

import { Outlet } from 'react-router-dom'

import {
  Alert,
  AppLayout,
  AppLayoutProps,
  Box,
  BreadcrumbGroup,
  BreadcrumbGroupProps,
  Flashbar,
  FlashbarProps,
  HelpPanel,
  HelpPanelProps,
  SpaceBetween,
  SplitPanel,
  SplitPanelProps,
} from '@cloudscape-design/components'

import { GeorockSideNavigation } from './components/SideNavigation'
import { Header } from './components/Header'
import { Authenticator } from '@aws-amplify/ui-react'
/**
 * Interface defining the context provided to child components through React Router's Outlet.
 * This context allows child components to modify various aspects of the application layout.
 */
export interface AppOutletContext {
  /** Set the breadcrumb navigation items */
  setBreadcrumbItems: Dispatch<SetStateAction<BreadcrumbGroupProps.Item[]>>
  
  /** Set the help panel content and properties */
  setHelp: Dispatch<SetStateAction<HelpPanelProps>>
  
  /** Control whether the navigation sidebar is open */
  setNavigationOpen: Dispatch<SetStateAction<boolean>>
  
  /** Set notification messages to display in the flashbar */
  setNotificationItems: Dispatch<
    SetStateAction<FlashbarProps.MessageDefinition[]>
  >
  
  /** Set the page title */
  setPageTitle: Dispatch<SetStateAction<string>>
  
  /** Set the side panel content and properties */
  setSidePanel: Dispatch<SetStateAction<SplitPanelProps>>
  
  /** Set the content type (cards, table, etc.) */
  setContentType: Dispatch<SetStateAction<AppLayoutProps.ContentType>>
  
  /** User alias if available */
  userAlias?: string
  
  /** Set the header variant for visual styling */
  setHeaderVariant: Dispatch<
    SetStateAction<'default' | 'high-contrast' | undefined>
  >
}

/**
 * Main application layout component for Georock.
 * This component sets up the overall UI structure using AWS Cloudscape Design components.
 * 
 * @param {any} props - Component properties including user and signOut function
 * @returns {JSX.Element} The rendered application layout
 */
export const GeorockAppLayout = (props: any = {}) => {
  // State for breadcrumb navigation items
  const [breadcrumbItems, setBreadcrumbItems] = useState<
    BreadcrumbGroupProps.Item[]
  >([])
  
  // State for navigation sidebar visibility
  const [navigationOpen, setNavigationOpen] = useState(true)
  
  // State for header visual variant
  const [headerVariant, setHeaderVariant] = useState<
    'default' | 'high-contrast' | undefined
  >('default')
  
  // State for notification messages
  const [notificationItems, setNotificationItems] = useState<
    FlashbarProps.MessageDefinition[]
  >([])
  
  // State for tools panel visibility
  const [toolsOpen, setToolsOpen] = useState(false)
  
  // State for help panel content with default welcome message
  const [help, setHelp] = useState<HelpPanelProps>({
    header: 'Welcome to Georock',
    children: (
      <SpaceBetween size="s">
        <Box>
          Georock is a collection of demos that apply Generative AI to
          Geospatial applications
        </Box>
        <Alert type="info">
          Note: In order to maximize variety demos, demos are not built to
          production standards.
        </Alert>
      </SpaceBetween>
    ),
  })
  
  // State for side panel content
  const [sidePanel, setSidePanel] = useState<SplitPanelProps>({
    header: '',
    children: <>Content for side panel</>,
  })
  
  // State for content display type (cards, table, etc.)
  const [contentType, setContentType] = useState<AppLayoutProps.ContentType>('cards')
  
  // State for split panel visibility
  const [splitPanelOpen, setSplitPanelOpen] = useState(true)


  /**
   * Context object passed to child components through React Router's Outlet.
   * This allows child routes to control aspects of the parent layout.
   */
  const appOutletContext: AppOutletContext = {
    setBreadcrumbItems,
    setHelp,
    setNavigationOpen,
    setNotificationItems,
    setPageTitle: useState('')[1], // Only using the setter function from useState
    setSidePanel,
    setContentType,
    setHeaderVariant,
  }
  /**
   * Render the application layout with header, navigation, content area, and panels
   */
  return (
    <>
      {/* Application header with title and sign out functionality */}
      <Header title="Georock" userSignOut={props.signOut} />
      
      {/* Main application layout using AWS Cloudscape Design AppLayout component */}
      <AppLayout
        breadcrumbs={<BreadcrumbGroup items={breadcrumbItems} />}
        headerVariant={headerVariant}
        navigationOpen={navigationOpen}
        navigation={<GeorockSideNavigation />}
        navigationHide={false}
        notifications={<Flashbar items={notificationItems} />}
        toolsOpen={toolsOpen}
        onToolsChange={({ detail }) => setToolsOpen(detail.open)}
        tools={<HelpPanel header={help.header}>{help.children}</HelpPanel>}
        contentType={contentType}
        content={<Outlet context={appOutletContext} />} // Render the current route with context
        splitPanel={
          sidePanel.header && (
            <SplitPanel hidePreferencesButton={true} header={sidePanel.header}>
              {sidePanel.children}
            </SplitPanel>
          )
        }
        splitPanelPreferences={{
          position: 'side',
        }}
        splitPanelOpen={splitPanelOpen}
        onSplitPanelToggle={() => setSplitPanelOpen(!splitPanelOpen)}
        onNavigationChange={() => setNavigationOpen(!navigationOpen)}
      />
    </>
  )
}

/**
 * Authenticated wrapper for the application layout.
 * This component uses AWS Amplify's Authenticator to handle user authentication
 * and only renders the main application layout when the user is authenticated.
 * 
 * @returns {JSX.Element} The authenticated application layout
 */
export const AuthenticatedAppLayout = () => {
  return (
    <div
      style={{
        height: '100vh',
        alignContent: 'center',
      }}
    >
      {/* AWS Amplify Authenticator with sign-up disabled */}
      <Authenticator hideSignUp>
        {/* Render the main app layout when authenticated, passing user and signOut function */}
        {({ user, signOut }) => (
          <GeorockAppLayout user={user} signOut={signOut} />
        )}
      </Authenticator>
    </div>
  )
}
