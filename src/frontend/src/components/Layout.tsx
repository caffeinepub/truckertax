import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useIsMobile } from "../hooks/use-mobile";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      {!isMobile && (
        <div className="w-56 shrink-0 h-full">
          <Sidebar />
        </div>
      )}

      {/* Mobile sidebar overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-40 flex">
          <button
            type="button"
            className="fixed inset-0 bg-background/80 backdrop-blur-sm border-0 cursor-default"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            tabIndex={-1}
          />
          <div className="relative z-50 w-56 h-full">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile top bar */}
        {isMobile && (
          <header className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              className="h-8 w-8"
              aria-label="Open navigation"
              data-ocid="mobile-menu-btn"
            >
              <Menu size={18} />
            </Button>
            {title && (
              <h1 className="text-sm font-semibold text-foreground truncate">
                {title}
              </h1>
            )}
          </header>
        )}

        {/* Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
