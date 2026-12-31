import { useState } from "react";
import { motion } from "motion/react";

import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";
import { certificates } from "../../../util/constants";

function CertificatesSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative flex flex-col overflow-hidden bg-page">
      <ScrollAnimation>
        <div className="mt-28 mb-8 px-4 sm:px-8">
          <SectionHeading title="Certifications" />
          <div
            className="card mx-auto mt-12 max-w-3xl divide-y divide-line px-6"
            onPointerLeave={() => setHovered(null)}
          >
            {certificates.map((item) => (
              <div
                key={item.name}
                className="group relative flex items-center gap-5 py-5"
                // Mouse only, so a tap on a phone doesn't leave the box behind
                onPointerEnter={(event) =>
                  event.pointerType === "mouse" && setHovered(item.name)
                }
              >
                {hovered === item.name && (
                  // Shared layoutId makes the box glide from row to row
                  <motion.span
                    layoutId="certificate-highlight"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 34,
                    }}
                    className="absolute -inset-x-4 inset-y-2 rounded-xl border border-accent/40 bg-accent/10"
                  />
                )}
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-white transition duration-300 group-hover:scale-115 group-hover:-rotate-8 group-hover:border-accent group-hover:shadow-[0_0_22px_-2px_var(--c-glow)]">
                  <img src={item.logo} alt="" className={item.logoSize} />
                </span>
                <div className="relative flex grow flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-6">
                  <h3 className="text-lg font-bold text-ink md:text-xl">
                    {item.name}
                  </h3>
                  <p className="font-semibold whitespace-nowrap text-accent">
                    {item.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default CertificatesSection;
