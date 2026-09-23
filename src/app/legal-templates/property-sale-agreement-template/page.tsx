'use client';

import Link from "next/link";
import { ArrowLeft, Download, FileText, Printer, Lock } from "lucide-react";
import { generateLegalPDF, generateLegalWord } from "@/utils/legalDocumentGenerator";

export default function SaleAgreementPage() {
  const handleDownloadPDF = () => {
    generateLegalPDF('legal-content', 'Property Sale Agreement');
  };

  const handleDownloadWord = () => {
    generateLegalWord('legal-content', 'Property Sale Agreement');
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
              <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Property Sale Agreement</h1>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Standard Agreement to Sale (Bana Khat) format. Essential for documenting the terms of property sale before the final sale deed.
              </p>

              <div id="legal-content" className="bg-secondary/20 border border-border rounded-none p-8 mb-8 font-serif text-sm text-foreground leading-relaxed shadow-inner h-96 overflow-y-auto">
                <p className="text-center font-bold text-lg mb-6">AGREEMENT TO SALE</p>
                <p className="mb-4">This Agreement to Sale is executed at ____________ on this ______ day of ____________, 20__.</p>
                <p className="mb-4"><strong>BETWEEN</strong></p>
                <p className="mb-4">_________________________, (hereinafter called the "SELLER").</p>
                <p className="mb-4 text-center font-bold">AND</p>
                <p className="mb-4">_________________________, (hereinafter called the "BUYER").</p>
                <p className="mb-4">WHEREAS the Seller is the absolute owner of the property described in the schedule below...</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>The total consideration for the sale of the said property is fixed at Rs. ____________/-.</li>
                  <li>The Buyer has paid an advance amount of Rs. ____________/- by Cheque No. _______.</li>
                  <li>The Seller agrees to hand over vacant possession of the property upon receipt of full payment.</li>
                  <li>The Seller assures that the property is free from all encumbrances, mortgages, and disputes.</li>
                </ol>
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
                  <span className="font-medium text-foreground">6 Pages</span>
                </li>
                <li className="flex justify-between">
                  <span>Jurisdiction:</span>
                  <span className="font-medium text-foreground">All India</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
