import { useState, useCallback } from 'react';

function useNavigation() {
  const [currentPath, setCurrentPath] = useState('/');

  const navigate = useCallback((path) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  }, []);

  return { currentPath, navigate };
}

export default useNavigation;

