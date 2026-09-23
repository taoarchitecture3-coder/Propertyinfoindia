'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { generateLegalPDF } from '@/utils/legalDocumentGenerator';
import { Printer, Download, FileText, CheckCircle, Calculator, FileCheck } from 'lucide-react';
import { useSession } from '@/components/SessionProvider';
import RecommendationWidget from '../RecommendationWidget';

const DOC_TYPES = [
  { value: 'gift', label: 'Gift Deed' },
  { value: 'sale', label: 'Property Sale Agreement' },
  { value: 'rent', label: 'Rental Agreement' },
  { value: 'nda', label: 'Non Disclosure Agreement' },
];

const STATES = [
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'uttarpradesh', label: 'Uttar Pradesh' },
  { value: 'delhi', label: 'Delhi' },
];

const REGISTRATION_CHECKLIST: Record<string, string[]> = {
  maharashtra: [
    "Execute document on proper stamp paper",
    "PAN and Aadhaar of both parties",
    "Two witnesses",
    "Encumbrance certificate",
    "Sub-registrar appointment"
  ],
  uttarpradesh: [
    "Stamp duty payment via e-stamp",
    "Property circle rate verification",
    "Seller identity proof",
    "Buyer identity proof",
    "Registration at local sub-registrar"
  ],
  delhi: [
    "E-stamp duty purchase",
    "Photographs of parties",
    "Property ownership proof",
    "Registration appointment"
  ]
};

export default function LegalDocumentGenerator({ initialDocType = 'gift', initialState = 'maharashtra' }: { initialDocType?: string; initialState?: string }) {
  const { sessionId } = useSession();
  const [docType, setDocType] = useState(initialDocType);
  const [state, setState] = useState(initialState);
  const [party1, setParty1] = useState('');
  const [party2, setParty2] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [propertyValue, setPropertyValue] = useState('');
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [stampDutyResult, setStampDutyResult] = useState<{ stampDuty: number; registrationFee: number } | null>(null);

  const handleGenerate = () => {
    let documentText = "";
    const val = parseFloat(propertyValue) || 0;

    if (docType === "gift") {
      documentText = `
GIFT DEED

This Gift Deed is executed between ${party1} (Donor) and ${party2} (Donee).

The Donor voluntarily gifts the immovable property located at:

${propertyAddress}

The approximate market value of the property is ₹${val.toLocaleString('en-IN')}.

The Donee accepts the gift and shall hold the property absolutely.

Signed by:
${party1}
${party2}

Witness 1:
Witness 2:
      `;
    } else if (docType === "sale") {
      documentText = `
PROPERTY SALE AGREEMENT

This agreement is made between:

Seller: ${party1}
Buyer: ${party2}

Property Address:
${propertyAddress}

Sale Value:
₹${val.toLocaleString('en-IN')}

The Seller agrees to transfer ownership upon receipt of full consideration.

Signed by both parties.

Seller: ${party1}
Buyer: ${party2}

Witnesses:
      `;
    } else if (docType === "rent") {
      documentText = `
RENTAL AGREEMENT

Landlord: ${party1}
Tenant: ${party2}

Property Address:
${propertyAddress}

Security deposit and rent shall be agreed between the parties.

Both parties agree to abide by local tenancy laws.

Landlord Signature:
Tenant Signature:
      `;
    } else if (docType === "nda") {
      documentText = `
NON DISCLOSURE AGREEMENT

This agreement is entered between:

${party1}
and
${party2}

Both parties agree not to disclose confidential information shared
during business discussions.

Signed:

${party1}
${party2}
      `;
    }

    setGeneratedDoc(documentText);

    // Calculate stamp duty
    let duty = 0;
    let registration = 0;

    if (state === "maharashtra") {
      duty = val * 0.05;
      registration = 30000;
    } else if (state === "uttarpradesh") {
      duty = val * 0.07;
      registration = val * 0.01;
    } else if (state === "delhi") {
      duty = val * 0.06;
      registration = val * 0.01;
    }

    setStampDutyResult({ stampDuty: duty, registrationFee: registration });

    // Log the document generation asynchronously
    if (sessionId) {
      fetch('/api/document/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          type: docType === 'rent' ? 'rental' : docType === 'sale' ? 'sale' : docType,
          input_data: { state, party1, party2, propertyAddress, propertyValue },
          generated_content: documentText,
          file_url: null // Since we're just generating text for now
        })
      }).catch(err => console.error('Silent doc save error', err));

      // Intelligence Layer: Track document generation
      import('@/lib/intelligence').then(({ trackFunnelStep }) => {
        trackFunnelStep(sessionId, 'document_generated', { docType });
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
     if (!generatedDoc) return;
     const title = DOC_TYPES.find(d => d.value === docType)?.label || 'Legal Document';
     generateLegalPDF('documentPreview', title);
  };

  return (
    <div className="space-y-8">
       {/* Form Section */}
       <div className="bg-white dark:bg-card shadow rounded-none p-6 border border-border">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Generate Legal Document
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Document Type"
              options={DOC_TYPES}
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
            />
            
            <Select
              label="State"
              options={STATES}
              value={state}
              onChange={(e) => setState(e.target.value)}
            />

            <Input
              label="Party 1 Name"
              placeholder="e.g. John Doe (Seller/Landlord/Donor)"
              value={party1}
              onChange={(e) => setParty1(e.target.value)}
            />

            <Input
              label="Party 2 Name"
              placeholder="e.g. Jane Doe (Buyer/Tenant/Donee)"
              value={party2}
              onChange={(e) => setParty2(e.target.value)}
            />

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-2">Property Address</label>
              <textarea
                className="input-field w-full min-h-[100px] py-2 px-3 rounded-none border border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={propertyAddress}
                onChange={(e) => setPropertyAddress(e.target.value)}
                placeholder="Enter full property address"
              />
            </div>

            <Input
              label="Property Value (₹)"
              type="number"
              placeholder="e.g. 5000000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(e.target.value)}
            />
          </div>

          <div className="mt-6">
            <Button onClick={handleGenerate} className="w-full md:w-auto">
              Generate Document
            </Button>
          </div>
       </div>

       {/* Results Section */}
       {generatedDoc && (
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Document Preview */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-card shadow rounded-none p-6 border border-border">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Generated Document</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handlePrint}>
                      <Printer className="w-4 h-4 mr-2" />
                      Print
                    </Button>
                    <Button variant="secondary" size="sm" onClick={handleDownloadPDF}>
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-secondary/20 p-8 rounded border border-border min-h-[400px]">
                  <pre id="documentPreview" className="whitespace-pre-wrap font-serif text-sm leading-relaxed text-foreground">
                    {generatedDoc}
                  </pre>
                </div>
              </div>
            </div>

            {/* Side Panel: Stamp Duty & Checklist */}
            <div className="space-y-6">
              {/* Stamp Duty */}
              {stampDutyResult && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900 rounded-none p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100">
                    <Calculator className="w-5 h-5" />
                    Estimated Stamp Duty
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Stamp Duty:</span>
                      <span className="font-medium">₹{stampDutyResult.stampDuty.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Registration Fee:</span>
                      <span className="font-medium">₹{stampDutyResult.registrationFee.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="pt-3 border-t border-blue-200 dark:border-blue-800 flex justify-between font-bold text-blue-900 dark:text-blue-100">
                      <span>Total:</span>
                      <span>₹{(stampDutyResult.stampDuty + stampDutyResult.registrationFee).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Checklist */}
              <div className="bg-white dark:bg-card border border-border rounded-none p-6 shadow-none">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-green-600" />
                  Registration Checklist
                </h3>
                <ul className="space-y-3">
                  {REGISTRATION_CHECKLIST[state]?.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <RecommendationWidget />
            </div>
         </div>
       )}
    </div>
  );
}
