'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useSession } from '@/components/SessionProvider';

export default function LeadCaptureForm() {
  const { sessionId } = useSession();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    budget: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/lead/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          session_id: sessionId,
          source: 'LeadCaptureForm',
          intent: 'build'
        })
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', phone: '', city: '', budget: '' });

        // Intelligence Layer: Track lead submission
        if (sessionId) {
          import('@/lib/intelligence').then(({ trackFunnelStep }) => {
            trackFunnelStep(sessionId, 'lead_submitted', { source: 'LeadCaptureForm' });
          });
        }
      } else {
        alert('Failed to submit. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Error submitting form.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 p-6 rounded-none border border-green-200 text-center">
        <h3 className="text-xl font-bold text-green-800 mb-2">Thank You!</h3>
        <p className="text-green-700">We have received your details. Our construction expert will contact you shortly.</p>
        <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4">Submit Another</Button>
      </div>
    );
  }

  return (
    <div className="bg-card p-6 rounded-none border border-border shadow-none">
      <h3 className="text-xl font-bold text-foreground mb-4">Get a Free Construction Quote</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
          placeholder="Enter your name"
        />
        <Input
          label="Phone Number"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          required
          type="tel"
          placeholder="Enter 10-digit mobile number"
        />
        <Input
          label="City"
          value={formData.city}
          onChange={(e) => setFormData({...formData, city: e.target.value})}
          required
          placeholder="Construction city"
        />
        <Select
          label="Estimated Budget"
          value={formData.budget}
          onChange={(e) => setFormData({...formData, budget: e.target.value})}
          options={[
             { value: '', label: 'Select Budget Range' },
             { value: '10-20L', label: '₹10 Lakhs - ₹20 Lakhs' },
             { value: '20-40L', label: '₹20 Lakhs - ₹40 Lakhs' },
             { value: '40L+', label: 'Above ₹40 Lakhs' }
          ]}
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Submitting...' : 'Get Quote Now'}
        </Button>
      </form>
    </div>
  );
}
