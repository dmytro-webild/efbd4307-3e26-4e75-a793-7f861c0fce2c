"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';

export default function PricingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <NavbarStyleFullscreen
        navItems={[
          { name: "Home", id: "/" },
          { name: "About", id: "/about-us" },
          { name: "Pricing", id: "/pricing" },
          { name: "Contact", id: "/contact" },
        ]}
        brandName="SublimeSites"
      />
      <PricingCardEight 
        title="Transparent Pricing"
        description="Choose the plan that fits your business goals."
        animationType="slide-up"
        textboxLayout="default"
        useInvertedBackground={false}
        plans={[
          { id: "starter", badge: "Essential", price: "$999", subtitle: "Best for individuals", features: ["Basic Web Design", "Mobile Responsive", "SEO Setup"], buttons: [{ text: "Get Started", href: "#contact" }] },
          { id: "pro", badge: "Professional", price: "$1999", subtitle: "Best for businesses", features: ["Everything in Starter", "CMS Integration", "Custom Analytics", "Priority Support"], buttons: [{ text: "Contact Sales", href: "#contact" }] }
        ]}
      />
    </ThemeProvider>
  );
}