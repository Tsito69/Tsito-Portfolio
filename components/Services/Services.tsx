"use client";
import { useState } from "react";
import { SERVICES } from "@/lib/services";
import AccordionItem from "./AccordionItem";
import { useReveal } from "@/hooks/useReveal";

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useReveal(".sec-head > *, .acc-item");

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section className="block alt" id="services" ref={ref}>
      <div className="sec-head right">
        <span className="tag tilt">DÉVELOPPEUR WEB</span>
        <h2>
          MES
          <br />
          SERVICES
        </h2>
      </div>
      <div className="acc">
        {SERVICES.map((service, i) => (
          <AccordionItem
            key={service.number}
            service={service}
            open={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  );
}
