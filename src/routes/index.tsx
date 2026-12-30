import type { ReactNode } from "react";
import { createBrowserRouter, Navigate, Outlet } from "react-router";

import { useAuth } from "@src/contexts/AuthContext";
import AppLayout from "@src/components/layouts/AppLayout";
import AuthLayout from "@src/components/layouts/AuthLayout";
import ErrorPage from "@src/pages/error/ErrorPage";

import { studentRoutes } from "./student";
import { teacherRoutes } from "./teacher";
import { adminRoutes } from "./admin";

function ProtectedRoute({ children }: { children?: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Memuat...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children ?? <Outlet />;
}

function GuestRoute({ children }: { children?: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Memuat...</p>;
  if (user) return <Navigate to="/dashboard" replace />;
  return children ?? <Outlet />;
}

export const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    ErrorBoundary: ErrorPage,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "login",
            lazy: async () => {
              const loginPage = await import("@src/pages/auth/LoginPage");
              return { Component: loginPage.default };
            },
          },
          {
            path: "register",
            lazy: async () => {
              const registerPage = await import("@src/pages/auth/RegisterPage");
              return { Component: registerPage.default };
            },
          },
          {
            path: "account-help",
            lazy: async () => {
              const accountHelpPage =
                await import("@src/pages/auth/AccountHelpPage");
              return { Component: accountHelpPage.default };
            },
          },
          {
            path: "",
            element: <Navigate to="/login" replace />,
          },
        ],
      },
    ],
  },
  {
    // element: <ProtectedRoute />,
    ErrorBoundary: ErrorPage,
    children: [
      {
        element: <AppLayout />,
        children: [
          ...studentRoutes,
          ...teacherRoutes,
          ...adminRoutes,
        ],
      },
    ],
  },
  {
    path: "/404",
    element: <ErrorPage />,
  },
  {
    path: "*",
    element: <Navigate to="/404" replace />,
  },
]);
