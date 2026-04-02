"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';

export default function AboutUsPage() {
  return (
    <ThemeProvider>
      <NavbarStyleFullscreen
        navItems={[
          { name: "Home", id: "home" },
          { name: "About", id: "about" },
          { name: "Features", id: "features" },
          { name: "Testimonials", id: "testimonials" },
          { name: "Pricing", href: "/pricing" },
          { name: "Contact", id: "contact" },
        ]}
        brandName="SublimeSites"
      />
      <InlineImageSplitTextAbout 
        heading={[{ type: "text", content: "Crafting digital experiences that grow businesses." }]}
        useInvertedBackground={false}
      />
    </ThemeProvider>
  );
}