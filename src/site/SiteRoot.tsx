import App from './App';
import { CatalogProvider } from './CatalogContext';
import { ErrorBoundary } from './ErrorBoundary';

// Mirrors the original src/main.tsx wrapper of the site.
export default function SiteRoot() {
  return (
    <ErrorBoundary>
      <CatalogProvider>
        <App />
      </CatalogProvider>
    </ErrorBoundary>
  );
}
