type Education = {
  degree: string;
  institution: string;
  duration?: string;
  cgpa: string;
};

const educationData: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science & Engineering",
    institution: "Holy Cross College",
    duration: "2022 – Present",
    cgpa: "CGPA: 3.83/4.00",
  },
  {
    degree: "Higher Secondary Education",
    institution: "Holy Cross College",
    duration: "2019 – 2021",
    cgpa: "CGPA: 5.00/5.00",
  },
  {
    degree: "Secondary Education",
    institution: "Lakers Public School",
    duration: "2017 – 2019",
    cgpa: "CGPA: 5.00/5.00",
  },
];

const EducationCard = ({
  edu,
  align,
}: {
  edu: Education;
  align: "left" | "right";
}) => {
  return (
    <div
      className={`w-full flex ${
        align === "left" ? "justify-start pr-10" : "justify-end pl-10"
      }`}
    >
      <div
        className="
          w-full max-w-xl
          bg-[#0b0b0b]
          rounded-2xl
          p-6
          border border-cyan-400/50
          shadow-[0_0_25px_rgba(56,189,248,0.45)]
          hover:shadow-[0_0_40px_rgba(56,189,248,0.65)]
          transition-all duration-300
        "
      >
        <h3 className="text-white text-lg font-semibold mb-1">
          {edu.degree}
        </h3>

        <p className="text-cyan-400 mb-2">
          {edu.institution}
        </p>

        {edu.duration && (
          <p className="text-gray-400 text-sm mb-2">
            {edu.duration}
          </p>
        )}

        <p className="text-white font-semibold">
          {edu.cgpa}
        </p>
      </div>
    </div>
  );
};

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-black relative">
      <h2 className="text-4xl font-bold text-center text-white mb-20">
        Education
      </h2>

      {/* Timeline line */}
      <div className="absolute left-1/2 top-36 bottom-16 w-[2px] bg-cyan-400/50 hidden md:block" />

      <div className="flex flex-col gap-24 max-w-6xl mx-auto relative">
        {educationData.map((edu, index) => (
          <EducationCard
            key={index}
            edu={edu}
            align={index % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
}
