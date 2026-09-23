'use client';

import Link from "next/link";
import { ArrowLeft, Download, FileText, Printer, Lock } from "lucide-react";
import { generateLegalPDF, generateLegalWord } from "@/utils/legalDocumentGenerator";

export default function RentalAgreementPage() {
  const handleDownloadPDF = () => {
    generateLegalPDF('legal-content', 'Rental Agreement');
  };

  const handleDownloadWord = () => {
    generateLegalWord('legal-content', 'Rental Agreement');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/legal-templates" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group">
          <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Templates
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-none shadow-none border border-border p-8">
              <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Rental Agreement Template</h1>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                A legally valid rental agreement format for residential properties in India. This template covers security deposit, rent amount, maintenance charges, and notice period clauses.
              </p>

              <div id="legal-content" className="bg-secondary/20 border border-border rounded-none p-8 mb-8 font-serif text-sm text-foreground leading-relaxed shadow-inner h-96 overflow-y-auto">
                <p className="text-center font-bold text-lg mb-6">RENTAL AGREEMENT</p>
                <p className="mb-4">This Rental Agreement is made on this ______ day of _______________, 20__ at _________________ between:</p>
                <p className="mb-4"><strong>LANDLORD:</strong> _________________________, s/o _________________________, residing at __________________________________________________________________ (hereinafter called the "LESSOR").</p>
                <p className="mb-4 text-center font-bold">AND</p>
                <p className="mb-4"><strong>TENANT:</strong> _________________________, s/o _________________________, residing at __________________________________________________________________ (hereinafter called the "LESSEE").</p>
                <p className="mb-4">WHEREAS, the Lessor is the absolute owner of the property situated at __________________________________________________________________ (hereinafter referred to as the "Premises").</p>
                <p className="mb-4">AND WHEREAS, the Lessee has requested the Lessor to grant lease of the said Premises for residential purpose, and the Lessor has agreed to lease the same on the following terms and conditions:</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>The lease shall be for a period of 11 months commencing from __________________.</li>
                  <li>The monthly rent shall be Rs. __________/- (Rupees _________________________ only) to be paid on or before the 5th of every month.</li>
                  <li>The Lessee has paid an interest-free refundable security deposit of Rs. __________/-.</li>
                  <li>The Lessee shall pay electricity and water charges as per meter reading.</li>
                  <li>The Lessee shall not sublet the premises to anyone else.</li>
                  <li>The Lessee shall maintain the premises in good condition and shall not cause any damage.</li>
                  <li>Either party can terminate this agreement by giving one month notice in writing.</li>
                </ol>
                <br />
                <div className="flex justify-between mt-8 pt-8">
                  <div className="text-center">
                    <p>__________________</p>
                    <p><strong>LESSOR</strong></p>
                  </div>
                  <div className="text-center">
                    <p>__________________</p>
                    <p><strong>LESSEE</strong></p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleDownloadWord}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" /> Download Word (.doc)
                </button>
                <button 
                  onClick={handleDownloadPDF}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2 text-destructive border-destructive/20 hover:bg-destructive/10"
                >
                  <Printer className="h-4 w-4" /> Download PDF
                </button>
              </div>
            </div>

            <div className="mt-8 bg-card rounded-none shadow-none border border-border p-8 prose prose-slate max-w-none prose-h3:text-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
              <h3>How to use this template?</h3>
              <ol>
                <li><strong>Download:</strong> Click the button above to get the editable Word file.</li>
                <li><strong>Fill Details:</strong> Replace the blanks (____) with actual names, dates, and amounts.</li>
                <li><strong>Print:</strong> Print the final draft on Stamp Paper of appropriate value (usually ₹100 or ₹500 depending on state).</li>
                <li><strong>Sign:</strong> Both Landlord and Tenant must sign all pages in the presence of two witnesses.</li>
                <li><strong>Notarize/Register:</strong> For agreements over 11 months, registration is mandatory. For 11 months, notarization is recommended.</li>
              </ol>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-none shadow-none border border-border p-6">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2 font-heading">
                <FileText className="h-5 w-5 text-primary" />
                Document Details
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex justify-between">
                  <span>Format:</span>
                  <span className="font-medium text-foreground">Word / PDF</span>
                </li>
                <li className="flex justify-between">
                  <span>Pages:</span>
                  <span className="font-medium text-foreground">4 Pages</span>
                </li>
                <li className="flex justify-between">
                  <span>Last Updated:</span>
                  <span className="font-medium text-foreground">Jan 2026</span>
                </li>
                <li className="flex justify-between">
                  <span>Language:</span>
                  <span className="font-medium text-foreground">English</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50/50 rounded-none border border-blue-100 p-6">
              <div className="flex items-start gap-3 mb-3">
                <Lock className="h-5 w-5 text-blue-600 mt-0.5" />
                <h4 className="font-bold text-blue-900">Legal Disclaimer</h4>
              </div>
              <p className="text-xs text-blue-800 leading-relaxed">
                This template is for informational purposes only. PropertyInfoIndia is not a law firm. We recommend consulting a lawyer for customizing clauses specific to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
