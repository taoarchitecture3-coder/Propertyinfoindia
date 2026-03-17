import { jsPDF } from 'jspdf';
import { CalculationResult } from '../components/calculator/types';

export const generateEstimatePDF = (result: CalculationResult) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  // -- Header --
  // Logo placeholder (Text for now)
  doc.setFontSize(24);
  doc.setTextColor(91, 70, 255); // Primary color #5B46FF
  doc.text('PassiveBuild', margin, yPos);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139); // Slate 500
  doc.text('Trusted Construction Estimator', margin, yPos + 6);

  // Date & ID
  const dateStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  doc.text(dateStr, pageWidth - margin - doc.getTextWidth(dateStr), yPos);
  
  yPos += 25;

  // -- Title --
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42); // Slate 900
  doc.text(`Construction Cost Estimate for ${result.city}`, margin, yPos);
  yPos += 10;

  doc.setLineWidth(0.5);
  doc.setDrawColor(226, 232, 240); // Slate 200
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 15;

  // -- Project Details Box --
  doc.setFillColor(248, 250, 252); // Slate 50
  doc.roundedRect(margin, yPos, pageWidth - (margin * 2), 40, 3, 3, 'F');
  
  const col1 = margin + 10;
  const col2 = pageWidth / 2 + 10;
  let detailsY = yPos + 12;

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139); // Label color
  doc.text('Built-up Area', col1, detailsY);
  doc.text('Quality Grade', col2, detailsY);
  
  detailsY += 6;
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42); // Value color
  doc.text(`${result.area} sq ft`, col1, detailsY);
  doc.text(`${result.quality.charAt(0).toUpperCase() + result.quality.slice(1)}`, col2, detailsY);

  detailsY += 12;
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text('Includes GST', col1, detailsY);
  doc.text('Includes Interiors', col2, detailsY);

  detailsY += 6;
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text(result.includesGST ? 'Yes (18%)' : 'No', col1, detailsY);
  doc.text(result.includesInteriors ? 'Yes' : 'No', col2, detailsY);

  yPos += 50;

  // -- Total Cost --
  doc.setFontSize(14);
  doc.setTextColor(100, 116, 139);
  doc.text('Estimated Total Cost', margin, yPos);
  
  yPos += 10;
  doc.setFontSize(32);
  doc.setTextColor(91, 70, 255); // Primary
  doc.text(`Rs. ${result.totalCost.toLocaleString('en-IN')}`, margin, yPos);
  
  yPos += 8;
  doc.setFontSize(11);
  doc.setTextColor(100, 116, 139);
  doc.text(`(approx. Rs. ${result.ratePerSqFt.toLocaleString('en-IN')} per sq ft)`, margin, yPos);

  yPos += 20;

  // -- Breakdown --
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('Cost Breakdown', margin, yPos);
  yPos += 10;

  // Table Header
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, yPos, pageWidth - (margin * 2), 10, 'F');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text('Component', margin + 5, yPos + 7);
  doc.text('Amount (Rs.)', pageWidth - margin - 50, yPos + 7, { align: 'right' });
  doc.text('%', pageWidth - margin - 5, yPos + 7, { align: 'right' });
  
  yPos += 10;

  // Row 1: Material
  doc.setTextColor(15, 23, 42);
  doc.text('Material Cost', margin + 5, yPos + 7);
  doc.text(result.materialCost.toLocaleString('en-IN'), pageWidth - margin - 50, yPos + 7, { align: 'right' });
  doc.text(`${Math.round((result.materialCost / result.totalCost) * 100)}%`, pageWidth - margin - 5, yPos + 7, { align: 'right' });
  doc.line(margin, yPos + 10, pageWidth - margin, yPos + 10);
  yPos += 10;

  // Row 2: Labour
  doc.text('Labour Cost', margin + 5, yPos + 7);
  doc.text(result.labourCost.toLocaleString('en-IN'), pageWidth - margin - 50, yPos + 7, { align: 'right' });
  doc.text(`${Math.round((result.labourCost / result.totalCost) * 100)}%`, pageWidth - margin - 5, yPos + 7, { align: 'right' });
  doc.line(margin, yPos + 10, pageWidth - margin, yPos + 10);
  yPos += 10;

  // Row 3: Other
  doc.text('Other / GST / Interiors', margin + 5, yPos + 7);
  doc.text(result.otherCost.toLocaleString('en-IN'), pageWidth - margin - 50, yPos + 7, { align: 'right' });
  doc.text(`${Math.round((result.otherCost / result.totalCost) * 100)}%`, pageWidth - margin - 5, yPos + 7, { align: 'right' });
  doc.line(margin, yPos + 10, pageWidth - margin, yPos + 10);
  yPos += 15;

  // -- Disclaimer --
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // Slate 400
  const disclaimer = "Note: This is an approximate estimate based on market averages and CPWD rates. Actual costs may vary based on site conditions, specific material brands chosen, and local labour fluctuations. This document is for planning purposes only.";
  const splitDisclaimer = doc.splitTextToSize(disclaimer, pageWidth - (margin * 2));
  doc.text(splitDisclaimer, margin, yPos);

  // -- Footer --
  const footerY = doc.internal.pageSize.getHeight() - 20;
  doc.setFontSize(10);
  doc.setTextColor(91, 70, 255);
  doc.text('Need a detailed quote? Contact us at expert@passivebuild.in', margin, footerY);

  doc.save(`Estimate_${result.city}_${new Date().getTime()}.pdf`);
};
