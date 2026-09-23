'use client';

import { useEffect, createContext, useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface SessionContextType {
  sessionId: string | null;
  updateSession: (intent?: string, last_action?: string) => void;
}

const SessionContext = createContext<SessionContextType>({
  sessionId: null,
  updateSession: () => {},
});

export const useSession = () => useContext(SessionContext);

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const initSession = async () => {
      try {
        let storedSessionId = localStorage.getItem('session_id');
        if (!storedSessionId) {
          storedSessionId = uuidv4();
          localStorage.setItem('session_id', storedSessionId);
        }
        
        setSessionId(storedSessionId);

        // Async init on backend
        await fetch('/api/session/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_id: storedSessionId, last_action: 'page_load' })
        }).catch(err => console.error('Session init failed silently', err));

        // Intelligence Layer: Track visit
        import('@/lib/intelligence').then(({ trackFunnelStep }) => {
          trackFunnelStep(storedSessionId as string, 'visited', { url: window.location.pathname });
        });

      } catch (e) {
        console.error('Session init error:', e);
      }
    };

    initSession();
  }, []);

  const updateSession = async (intent?: string, last_action?: string) => {
    if (!sessionId) return;
    try {
      await fetch('/api/session/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, intent, last_action })
      }).catch(err => console.error('Session update failed silently', err));
    } catch (e) {
      console.error('Session update error:', e);
    }
  };

  return (
    <SessionContext.Provider value={{ sessionId, updateSession }}>
      {children}
    </SessionContext.Provider>
  );
}
