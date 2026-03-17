import { type Guide } from '@/data/guidesData';

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function processGuideContent(html: string): { content: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  
  // Use a regex to find h2 and h3 tags
  // Handling potential attributes in the tag, though our data currently doesn't have them.
  // Also handling nested tags in the text for ID generation.
  
  const processedContent = html.replace(/<(h[23])(?:\s+[^>]*)?>(.*?)<\/\1>/gi, (match, tag, innerHtml) => {
    // Strip HTML tags to get plain text for the ID and TOC label
    const plainText = innerHtml.replace(/<[^>]*>/g, '');
    
    // Create a clean ID
    const id = plainText
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    const level = parseInt(tag.charAt(1)); // 2 or 3
    toc.push({ id, text: plainText, level });
    
    // Return the tag with ID and a scroll-margin class for proper offset
    // Also adding a group class for the anchor link visibility
    return `<${tag} id="${id}" class="scroll-mt-24 group relative flex items-center gap-2">
      <a href="#${id}" class="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-primary transition-opacity p-1" aria-label="Link to this section">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      </a>
      ${innerHtml}
    </${tag}>`;
  });

  return { content: processedContent, toc };
}
