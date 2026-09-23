'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/components/SessionProvider';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Recommendation {
  type: string;
  title: string;
  priority: number;
}

export default function RecommendationWidget() {
  const { sessionId } = useSession();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  useEffect(() => {
    if (!sessionId) return;

    // Fetch recommendations
    fetch(`/api/recommendations?session_id=${sessionId}`)
      .then(res => res.json())
      .then(data => {
        if (data.recommendations && data.recommendations.length > 0) {
          setRecommendation(data.recommendations[0]);
        }
      })
      .catch(err => console.error('Failed to load recommendations', err));
  }, [sessionId]);

  if (!recommendation) return null;

  let href = '/';
  if (recommendation.type === 'generate_document') href = '/legal-templates/property-sale-agreement-template';
  else if (recommendation.type === 'check_stamp_duty') href = '/tools/stamp-duty-calculator';
  else if (recommendation.type === 'material_estimator') href = '/tools/construction-material-calculator';
  else if (recommendation.type === 'contact_expert') href = '/start';

  return (
    <div className="mt-8 bg-card border-2 border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 bg-accent block" />
          <span className="text-[12px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">
            Recommended Next Step
          </span>
        </div>
        <p className="text-[15px] font-bold text-foreground">
          Based on your activity, here is what you might need next.
        </p>
      </div>
      <Link href={href} className="btn-primary text-[14px] shrink-0 whitespace-nowrap">
        {recommendation.title}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
