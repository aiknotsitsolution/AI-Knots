
import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Services()
{
  const servicesList = [
    {
      id: "01",
      title: "Custom Software Development",
      image: "/services/01-custom-software-development.webp",
      desc: "Build powerful, tailor-made software solutions, web applications, and business tools designed to meet your unique needs and drive growth.",
    },
    {
      id: "02",
      title: "Web Design & Development",
      image: "/services/02-web-design-development.webp",
      desc: "Create engaging, responsive websites and e-commerce experiences that strengthen your digital presence and connect you with your audience.",
    },
    {
      id: "03",
      title: "AI & Business Process Automation",
      image: "/services/03-ai-business-process-automation.webp",
      desc: "Simplify complex workflows with intelligent automation that reduces repetitive tasks, improves efficiency, and streamlines business operations.",
    },
    {
      id: "04",
      title: "Digital Marketing",
      image: "/services/04-digital-marketing.webp",
      desc: "Strengthen your online presence with result-driven marketing strategies that improve visibility, engage audiences, and drive business growth.",
    },
    {
      id: "05",
      title: "BPO Solutions",
      image: "/services/05-bpo-solutions.webp",
      desc: "Streamline business operations with reliable support, efficient process management, and practical solutions that improve productivity and simplify daily tasks.",
    },
  ];

  return (
    <main className="w-full bg-[#f6f7f9]">

      {/* PAGE HEADING */}
      <section className="w-full pt-12 md:pt-14 pb-7 md:pb-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">

          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <ShieldCheck size={14} />
            <span>OUR EXPERTISE</span>
          </div>

          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Our Services
          </h1>

          <p className="font-['Inter'] text-base md:text-[17px] text-[#475569] max-w-[750px] leading-relaxed">
            We bring together technical expertise and creative thinking to deliver solutions that address business challenges and create new opportunities.
          </p>

        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="w-full pb-16 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {servicesList.map((service, index) => (
              <div
                key={service.id}
                className={`${index === 4
                    ? "md:col-span-2 flex justify-center"
                    : ""
                  }`}
              >
                <article
                  id={`service-${service.id}`}
                  className={`figma-gradient-card w-full ${index === 4 ? "md:!w-1/2" : ""
                    } text-center`}
                >

                  {/* SERVICE IMAGE */}
                  <div className="w-full aspect-[2.07] rounded-[14px] overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* SERVICE TITLE */}
                  <h2 className="font-['Manrope'] font-bold text-[16px] md:text-[17px] text-black mt-2 mb-2">
                    {service.id}. {service.title}
                  </h2>

                  {/* SERVICE DESCRIPTION */}
                  <p className="font-['Inter'] text-[13px] md:text-[13.5px] text-[#404040] leading-[1.5]">
                    {service.desc}
                  </p>

                </article>
              </div>
            ))}

          </div>

        </div>
      </section>

    </main>
  );
}
