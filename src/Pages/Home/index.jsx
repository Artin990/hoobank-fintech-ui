import React from "react";
import Hero from "./Hero";
import Stats from "./Stats";
import Business from "./Business";
import Billing from "./Billing";
import CardDeal from "./CardDeal";
import Testimonials from "./Testimonials";
import Clients from "./Clients";
import CTA from "./CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Business />
      <Billing />
      <CardDeal />
      <Testimonials />
      <Clients />
      <CTA />
    </>
  );
}
