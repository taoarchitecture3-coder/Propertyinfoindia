// src/lib/intelligence.ts

// Helper function to track funnel asynchronously without blocking
export function trackFunnelStep(sessionId: string, step: 'visited' | 'calculator_used' | 'document_generated' | 'lead_submitted', metadata: any = {}) {
  // Fire and forget
  if (!sessionId) return;
  
  fetch('/api/intelligence/funnel', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      session_id: sessionId,
      step,
      metadata
    }),
  }).catch((err) => {
    // Silently catch errors so we don't break UI
    console.error('Funnel track failed:', err);
  });
}
