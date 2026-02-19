import { useState, useCallback } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './components/theme-context';
import { LoadingScreen } from './components/loading-screen';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <ThemeProvider>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <RouterProvider router={router} />
      </div>
    </ThemeProvider>
  );
}
