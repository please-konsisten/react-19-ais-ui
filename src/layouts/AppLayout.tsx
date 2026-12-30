import { useState } from "react";
import { SidebarProvider } from "@src/components/ui/sidebar";
import AppSidebar from "@src/components/features/AppSidebar";
import { Outlet } from "react-router";
import AppHeader from "@src/components/features/AppHeader";
import "@src/index.css";

export default function AppLayout() {
  const [open, setOpen] = useState(true);

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <AppSidebar />
      <div
        id="main-content"
        className={`flex-1 min-h-screen w-full transition-all duration-300 ease-in-out
          px-3 pb-2 pt-16
          sm:px-4 sm:pb-3 sm:pt-18 
          md:px-6 md:py-4 
          lg:px-8 lg:py-5 
          xl:px-10 xl:py-6 
          2xl:max-w-[1600px] 2xl:mx-auto 2xl:px-12
          ${open ? "md:ml-0" : "md:ml-0"} 
        `}
      >
        {/* Main Content Start */}
        <AppHeader />
        <main className="mt-4">
          <Outlet />
        </main>
        {/* Main Content End */}
      </div>
    </SidebarProvider>
  );
}
