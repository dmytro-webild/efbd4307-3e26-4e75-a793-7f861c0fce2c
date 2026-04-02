"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function AboutUsPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/about-us" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="SublimeSites"
          />
        </div>
        <div className="container mx-auto py-20 px-6">
          <h1 className="text-4xl font-bold mb-6">About Us</h1>
          <p className="text-lg">We are dedicated to building high-converting websites for local businesses.</p>
        </div>
        <div id="footer" data-section="footer">
          <FooterBase
            columns={[
              { title: "SublimeSites", items: [{ label: "Home", href: "/" }] },
              { title: "Legal", items: [{ label: "Privacy", href: "/" }] },
            ]}
            logoText="SublimeSites"
            copyrightText="© 2025 | SublimeSites"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}