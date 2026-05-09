export const metadata = {
  title: "RepLink — Earn £500 Per Year as a UK Amazon Seller Director",
  description: "Get paid £500 per year to act as a verified director for a UK Amazon seller company. Written agreement, fixed annual payment, one-time identity check.",
};

import Hero from "@/components/hero-home";
import WhyThisExists from "@/components/midway-cta";
import HowItWorks from "@/components/features-planet";
import WhatYouReceive from "@/components/earnings-breakdown";
import YourProtections from "@/components/large-testimonial";
import WhoThisIsFor from "@/components/role-types";
import ProofSection from "@/components/testimonials";
import CustomerStories from "@/components/customer-stories";
import Faq from "@/components/faq";
import FinalCta from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyThisExists />
      <HowItWorks />
      <WhatYouReceive />
      <YourProtections />
      <WhoThisIsFor />
      <ProofSection />
      <CustomerStories />
      <Faq />
      <FinalCta />
    </>
  );
}
