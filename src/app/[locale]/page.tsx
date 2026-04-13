import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ServiceSection } from "@/components/sections/service-section";
import { Gallery } from "@/components/sections/gallery";
import { References } from "@/components/sections/references";
import { Contact } from "@/components/sections/contact";
import { services } from "@/data/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      {services.map((service) => (
        <ServiceSection key={service.id} config={service} />
      ))}
      <Gallery />
      <References />
      <Contact />
    </>
  );
}
