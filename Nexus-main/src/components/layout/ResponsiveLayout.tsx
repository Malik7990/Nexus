import React from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  sidebarWidth?: string;
  collapsible?: boolean;
}

/**
 * A responsive layout component that adapts to different screen sizes
 * Provides a consistent layout with optional sidebar, header, and footer
 */
export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  sidebar,
  header,
  footer,
  sidebarWidth = 'w-64',
  collapsible = true,
}) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  // Close sidebar when switching to desktop view
  React.useEffect(() => {
    if (isDesktop) {
      setSidebarOpen(false);
    }
  }, [isDesktop]);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      {header && (
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
          {React.cloneElement(header as React.ReactElement, { 
            toggleSidebar, 
            sidebarOpen,
            isDesktop 
          })}
        </div>
      )}
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar for desktop */}
        {sidebar && isDesktop && (
          <div className={`hidden lg:block ${sidebarWidth} flex-shrink-0`}>
            {sidebar}
          </div>
        )}
        
        {/* Mobile sidebar overlay */}
        {sidebar && !isDesktop && sidebarOpen && (
          <div className="fixed inset-0 z-40 flex">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity" 
              onClick={toggleSidebar}
            />
            
            {/* Sidebar */}
            <div className={`relative flex-1 flex flex-col max-w-xs ${sidebarWidth} bg-white`}>
              <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                  className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  onClick={toggleSidebar}
                >
                  <span className="sr-only">Close sidebar</span>
                  <svg
                    className="h-6 w-6 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              {sidebar}
            </div>
          </div>
        )}
        
        {/* Main content */}
        <div className="flex-1 overflow-auto">
          <div className="py-6">
            <div className="px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      {footer && (
        <div className="bg-white border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};