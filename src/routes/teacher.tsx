export const teacherRoutes = [
  {
    path: "teacher",
    children: [
      {
        path: "dashboard",
        lazy: async () => {
          const dashboardPage = await import("@src/pages/teacher/DashboardPage");
          return { Component: dashboardPage.default };
        },
      },
      // Tambahkan rute teacher lainnya di sini (misal: path: "lectures")
    ],
  },
];
