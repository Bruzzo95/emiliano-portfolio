"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";
import { useLanguage } from "@/lib/language-context";

export function Metrics() {
  const { copy } = useLanguage();

  return (
    <section className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={copy.metrics.eyebrow}
          title={copy.metrics.title}
          description={copy.metrics.description}
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {copy.metrics.items.map((metric) => (
            <motion.div key={metric.label} variants={staggerItem}>
              <Card className="h-full p-6">
                <p className="bg-[linear-gradient(135deg,#3CCEB8,#8B5CF6)] bg-clip-text text-5xl font-semibold text-transparent">
                  {metric.value}
                </p>
                <h3 className="mt-5 text-lg font-semibold text-white">{metric.label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{metric.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
