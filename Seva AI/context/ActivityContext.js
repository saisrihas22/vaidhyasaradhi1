"use client";
import React, { createContext, useState, useContext, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const ActivityContext = createContext();

export function ActivityProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profileImage, setProfileImage] = useState("https://www.meowbox.com/cdn/shop/articles/Screen_Shot_2024-03-15_at_10.53.41_AM.png?v=1710525250&width=1100");
  const [sessionData, setSessionData] = useState({
    diagnosis: null,
    confidence: null,
    homeRemedy: null,
    medicationSuggestion: null,
    precautions: null,
    language: 'English',
    records: [],
  });

  const updateSession = (data) => {
    setSessionData((prev) => ({ ...prev, ...data }));
  };

  const addRecord = (record) => {
    setSessionData((prev) => ({
      ...prev,
      records: [...prev.records, record]
    }));
  };

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <ActivityContext.Provider value={{ 
      sessionData, 
      updateSession, 
      addRecord, 
      isAuthenticated, 
      login, 
      logout,
      profileImage,
      setProfileImage
    }}>
      <AuthGuard>{children}</AuthGuard>
    </ActivityContext.Provider>
  );
}

function AuthGuard({ children }) {
  const { isAuthenticated } = useContext(ActivityContext);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated && pathname !== '/login') {
      router.replace('/login');
    } else if (isAuthenticated && pathname === '/login') {
      router.replace('/');
    }
  }, [isAuthenticated, pathname, router]);

  // Optionally, hide the children if not authenticated and not on login page
  // to prevent flickering of protected content.
  if (!isAuthenticated && pathname !== '/login') {
    return null; // or a loading spinner
  }

  return <>{children}</>;
}

export const useActivity = () => useContext(ActivityContext);
