
import ProcessCard from "./ProcessCard";

const processSteps = [
  {
    number: "01",
    title: "Discover & Understand",
    description: "We analyze your needs to find the right solutions.",
    className: "lg:-rotate-[2deg]",
  },
  {
    number: "02",
    title: "Plan & Strategize",
    description: "We define the roadmap, strategy, and right technologies.",
    className: "lg:translate-y-[60px] lg:rotate-[2deg]",
  },
  {
    number: "03",
    title: "Build & Implement",
    description: "We build tailored solutions and refine them at every stage.",
    className: "lg:rotate-[2deg]",
  },
  {
    number: "04",
    title: "Deliver & Optimize",
    description: "We support your growth with scalable, evolving solutions.",
    className: "lg:translate-y-[64px] lg:-rotate-[2deg]",
  },
];

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-start pt-5 relative z-10">
  {processSteps.map((step) => (
    <ProcessCard
      key={step.number}
      {...step}
    />
  ))}
</div>
