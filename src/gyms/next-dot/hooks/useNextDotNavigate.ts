import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Custom hook that wraps useNavigate to automatically prefix paths with /next-dot
 * when navigating within the NextDot Travels application
 */
export const useNextDotNavigate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're currently on a NextDot page
  const isNextDotPage = location.pathname.startsWith('/next-dot');
  const baseUrl = isNextDotPage ? '/next-dot' : '';

  return (path: string) => {
    // If path is absolute (starts with /), prefix with baseUrl
    if (path.startsWith('/')) {
      navigate(`${baseUrl}${path}`);
    } else {
      // Relative paths are passed through as-is
      navigate(path);
    }
  };
};
