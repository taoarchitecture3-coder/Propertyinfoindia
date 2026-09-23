'use client';

import React, { useEffect, useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  ArrowLeft,
  Star,
  MapPin,
  Wallet,
  Globe,
  Instagram,
  Download,
  Save,
  CheckCircle2,
  Briefcase,
  Award,
  ExternalLink,
} from 'lucide-react';
import { usePlannerStore } from '@/lib/projectPlannerStore';
import { matchArchitects } from '@/lib/architectMatcher';
import architectsRaw from '@/data/architects.json';
import type { Architect, ArchitectMatch } from '@/lib/types/planner';
import { useSession } from '@/components/SessionProvider';
import { PdfTemplate } from './PdfTemplate';

export default function StepRecommendations() {
  const { profile, plan, architects, setArchitects, prevStep } = usePlannerStore();
  const { sessionId } = useSession();

  // Lead capture state
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  const pdfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (architects.length === 0) {
      const matched = matchArchitects(architectsRaw.architects as Architect[], profile);
      setArchitects(matched);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    if (!name || !phone) return;
    setSaving(true);

    try {
      await fetch('/api/project-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          user_name: name,
          user_phone: phone,
          inputs: profile,
          generated_plan: plan,
          matched_architects: architects.map((a) => ({ id: a.id, name: a.name, score: a.matchScore })),
        }),
      });

      // Also track in intelligence funnel
      if (sessionId) {
        import('@/lib/intelligence').then(({ trackFunnelStep }) => {
          trackFunnelStep(sessionId, 'lead_submitted', { source: 'ProjectPlanner' });
        });
      }

      setSaved(true);
      await generatePdf();
    } catch (err) {
      console.error('Save failed:', err);
      alert('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const generatePdf = async () => {
    if (!pdfRef.current) return;
    setIsGeneratingPdf(true);
    try {
      // Small timeout to ensure fonts/layout are rendered
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const canvas = await html2canvas(pdfRef.current, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`PropertyInfoIndia-Plan-${profile.city}.pdf`);
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const formatScore = (score: number) => Math.min(Math.round(score), 100);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
          Recommended Architects
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Based on your project in {profile.city} — budget, type, and quality preferences.
        </p>
      </div>

      {/* Architect Cards */}
      {architects.length > 0 ? (
        <div className="space-y-5 mb-10">
          {architects.map((arch, idx) => (
            <div
              key={arch.id}
              className="bg-card rounded-none border border-border p-6 md:p-8 hover:shadow-none hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Rank Badge */}
                <div className="flex md:flex-col items-center gap-3 md:gap-1">
                  <div
                    className={`w-12 h-12 rounded-none flex items-center justify-center text-lg font-bold shrink-0
                    ${idx === 0 ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-secondary text-muted-foreground'}`}
                  >
                    #{idx + 1}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{formatScore(arch.matchScore)}%</div>
                    <div className="text-[10px] text-muted-foreground uppercase">match</div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-xl font-heading font-bold text-foreground">{arch.name}</h3>
                      {arch.firm && (
                        <p className="text-sm text-accent font-medium">{arch.firm}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-none text-sm">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {arch.rating}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{arch.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary rounded-none px-2.5 py-1 text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {arch.city}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary rounded-none px-2.5 py-1 text-muted-foreground">
                      <Wallet className="h-3 w-3" /> ₹{arch.budgetMin}L – ₹{arch.budgetMax}L
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary rounded-none px-2.5 py-1 text-muted-foreground">
                      <Briefcase className="h-3 w-3" /> {arch.projectsCompleted} projects
                    </span>
                    {arch.styles.slice(0, 3).map((style) => (
                      <span key={style} className="text-xs bg-primary/5 text-primary rounded-none px-2.5 py-1 capitalize">
                        {style}
                      </span>
                    ))}
                  </div>

                  {/* Why matched */}
                  <div className="mt-4 bg-green-50/50 border border-green-100 rounded-none p-3">
                    <p className="text-[11px] text-green-700 font-semibold uppercase mb-1 flex items-center gap-1">
                      <Award className="h-3 w-3" /> Why We Recommend
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {arch.matchReasons.map((reason, i) => (
                        <span key={i} className="text-xs text-green-800 bg-green-100 rounded-none px-2 py-0.5">
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-4">
                    {arch.website && (
                      <a href={arch.website} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        <Globe className="h-3 w-3" /> Website <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                    {arch.instagram && (
                      <a href={arch.instagram} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        <Instagram className="h-3 w-3" /> Instagram <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-secondary/30 rounded-none p-10 text-center mb-10">
          <p className="text-muted-foreground">
            We&apos;re currently expanding our architect network in {profile.city}. Save your plan and we&apos;ll send recommendations when available.
          </p>
        </div>
      )}

      {/* Save / Download CTA */}
      <div className="bg-card rounded-none border-2 border-primary/20 p-6 md:p-8">
        {saved ? (
          <div className="text-center py-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-none bg-green-100 mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Plan Saved!</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Your project plan has been saved. Our team will review it and reach out with personalised guidance for your {profile.city} project.
            </p>
            <button
              onClick={generatePdf}
              disabled={isGeneratingPdf}
              className={`btn-primary px-8 py-3 text-sm flex items-center justify-center mx-auto ${isGeneratingPdf ? 'opacity-70 cursor-wait' : ''}`}
            >
              <Download className="h-4 w-4 mr-2" />
              {isGeneratingPdf ? 'Generating PDF...' : 'Download PDF Again'}
            </button>
          </div>
        ) : showLeadForm ? (
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-2 text-center">Save Your Plan</h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              Enter your details and we&apos;ll save your project plan. No spam — we only reach out with relevant updates.
            </p>
            <div className="max-w-md mx-auto space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="input-field"
                />
              </div>
              <button
                onClick={handleSave}
                disabled={saving || !name || !phone}
                className={`btn-primary w-full py-3 ${(!name || !phone) ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save My Plan'}
              </button>
              <button
                onClick={() => setShowLeadForm(false)}
                className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Maybe later
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-1">Your plan is ready</h3>
              <p className="text-sm text-muted-foreground">
                Save it to get personalised follow-ups, or download as PDF.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button
                onClick={() => setShowLeadForm(true)}
                className="btn-primary px-6 py-3 text-sm"
              >
                <Save className="h-4 w-4 mr-2" />
                Save My Plan
              </button>
              <button
                className="btn-secondary px-6 py-3 text-sm"
                onClick={() => {
                  if (saved) {
                     generatePdf();
                  } else {
                     setShowLeadForm(true);
                  }
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Back */}
      <div className="flex justify-start mt-8">
        <button onClick={prevStep} className="btn-secondary px-6 py-3 text-sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Plan
        </button>
      </div>

      {/* Hidden PDF Template */}
      <PdfTemplate ref={pdfRef} profile={profile} plan={plan} />
    </div>
  );
}
