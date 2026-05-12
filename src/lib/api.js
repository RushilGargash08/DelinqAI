const DEFAULT_API_BASE_URL = "http://127.0.0.1:8000";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, "");

export function buildApiUrl(path) {
  // If we are on GitHub Pages (or any static host), map paths to local JSON artifacts
  const isStaticHost = window.location.hostname.includes('github.io');
  
  if (isStaticHost) {
    const cleanPath = path.split('?')[0].replace(/^\//, '');
    
    // Map common endpoints to static files
    if (cleanPath === 'customers') return `${import.meta.env.BASE_URL}data/customers.json`;
    if (cleanPath === 'portfolio-summary') return `${import.meta.env.BASE_URL}data/portfolio-summary.json`;
    if (cleanPath === 'analytics/top-risks') return `${import.meta.env.BASE_URL}data/analytics/top-risks.json`;
    if (cleanPath === 'analytics/insights') return `${import.meta.env.BASE_URL}data/analytics/insights.json`;
    
    // Fallback for customer details (using the main customers list as a pool)
    if (cleanPath.startsWith('customers/')) return `${import.meta.env.BASE_URL}data/customers.json`;

    return `${import.meta.env.BASE_URL}data/${cleanPath}.json`;
  }

  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
