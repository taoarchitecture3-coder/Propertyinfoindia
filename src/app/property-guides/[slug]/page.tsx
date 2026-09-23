import { notFound } from "next/navigation";
import { guides } from "@/data/guidesData";
import { processGuideContent } from "@/lib/guideUtils";
import GuideViewer from "@/components/guides/GuideViewer";

export const revalidate = 86400; // ISR cache for 24 hours

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: `${guide.title} - PropertyInfoIndia`,
    description: guide.description,
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  // Process the content to add IDs and extract TOC
  const { content, toc } = processGuideContent(guide.content);

  return (
    <GuideViewer 
      guide={guide} 
      content={content} 
      toc={toc} 
    />
  );
}
