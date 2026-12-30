export const adminRoutes = [
  {
    path: "admin",
    children: [
      {
        path: "dashboard",
        lazy: async () => {
          const dashboardPage = await import("@src/pages/admin/DashboardPage");
          return { Component: dashboardPage.default };
        },
      },
      // Tambahkan rute admin lainnya di sini (misal: path: "users")
    ],
  },
];
