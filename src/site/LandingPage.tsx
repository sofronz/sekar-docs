import { Hero } from "./sections/Hero";
import { Features } from "./sections/Features";
import { ComponentShowcase } from "./sections/ComponentShowcase";
import { LivePreview } from "./sections/LivePreview";
import { PreviewGallery } from "./sections/PreviewGallery";
import { DocsTeaser } from "./sections/DocsTeaser";
import { Donate } from "./sections/Donate";

/** Halaman landing pengenalan Sekar UI. */
export function LandingPage() {
  return (
    <div className="flex flex-col gap-8">
      <Hero />
      <Features />
      <ComponentShowcase />
      <LivePreview />
      <PreviewGallery />
      <DocsTeaser />
      <Donate />
    </div>
  );
}
