import { useEffect } from 'react';

declare global {
  interface Window {
    frameworkReady?: () => void;
  }
}

export function useFrameworkReady() {
  useEffect(() => {
    // window is not defined in React Native / Expo Go — guard it safely
    if (typeof window !== 'undefined') {
      window.frameworkReady?.();
    }
  });
}
