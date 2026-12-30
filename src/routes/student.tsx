export const studentRoutes = [
  {
    path: "dashboard",
    lazy: async () => {
      const dashboardPage = await import("@src/pages/student/DashboardPage");
      return { Component: dashboardPage.default };
    },
  },
  // Tambahkan rute student lainnya di sini
];
