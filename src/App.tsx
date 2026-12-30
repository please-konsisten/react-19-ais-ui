import { RouterProvider } from 'react-router/dom';

import { AuthProvider } from '@src/providers/AuthProvider';
import { ThemeProvider } from '@src/providers/ThemeProvider';
import { router } from '@src/routes';
import '@src/index.css';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light">
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  );
}

