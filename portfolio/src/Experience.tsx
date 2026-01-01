import greenLeadLogo from "./assets/greenleadlogo.png";
import torkLogo from "./assets/torklogo.jpg";
import ieeeSbLogo from "./assets/ieee_cuet_sb.png";
import cdsLogo from "./assets/cuet_debating_society.png";
import cccLogo from "./assets/cuet_computer_club.png";
import ieeeCsLogo from "./assets/ieee_cs_cuet.png";
import hultLogo from "./assets/hult_prize.png";

const experiences = [
  {
    type: "Work",
    company: "Green Lead",
    logo: greenLeadLogo,
    role: "Tech Solutions Architect",
    duration: "Nov 2024 - Present · 1 yr 2 mos",
    employmentType: "Full-time",
    skills: ["WordPress", "React.js", "HTML", "CSS"],
    description: [
      "Developed a wind power generation calculator for renewable energy estimation",
      "Designed and implemented a solar power calculator for real-time capacity analysis",
      "Launched an AI-powered chatbot to automate user support and queries",
    ],
  },
  {
    type: "Work",
    company: "The Tork",
    logo: torkLogo,
    role: "Intern",
    duration: "Nov 2024 - Mar 2025 · 5 mos",
    employmentType: "Internship",
    skills: ["Networking", "Digital Marketing", "Jira"],
    description: [
      "Assisted in network setup and basic troubleshooting",
      "Supported digital marketing campaigns and performance tracking",
      "Used Jira for task tracking and sprint coordination",
    ],
  },
];

const organizations = [
  {
    type: "Organization",
    company: "IEEE CUET Student Branch",
    logo: ieeeSbLogo,
    role: "Vice Chair",
    duration: "Aug 2025 - Present · 5 mos",
    employmentType: "Student Organization",
    skills: [],
  },
  {
    type: "Organization",
    company: "CUET Debating Society",
    logo: cdsLogo,
    role: "Debate Secretary",
    duration: "Aug 2025 - Present · 5 mos",
    employmentType: "Student Organization",
    skills: [],
  },
  
  {
    type: "Organization",
    company: "CUET Computer Club",
    logo: cccLogo,
    role: "Joint General Secretary",
    duration: "Aug 2025 - Present · 5 mos",
    employmentType: "Student Organization",
    skills: [],
  },
  {
    type: "Organization",
    company: "IEEE Computer Society CUET Student Branch Chapter",
    logo: ieeeCsLogo,
    role: "Organizing Secretary",
    duration: "Aug 2025 - Present · 5 mos",
    employmentType: "Student Organization",
    skills: [],
  },
  {
    type: "Organization",
    company: "HULT PRIZE at CUET",
    logo: hultLogo,
    role: "Secretary of Content Writing & Documentation",
    duration: "Nov 2023 - Feb 2024 · 4 mos",
    employmentType: "Student Organization",
    skills: ["Creative Writing"],
  },
];

const ExperienceCard = ({ exp }: { exp: any }) => (
  <div
   className="experience-card flex flex-row gap-4 p-4 w-16 min-h-80 bg-[#000000] 
           rounded-2xl 
           shadow-[0_0_30px_rgba(56,189,248,0.35)] 
           hover:shadow-[0_0_45px_rgba(0,0,0,0,100)]
           transition-all duration-300"
  >
    <div className="card-header flex items-center gap-4">
      <img
        src={exp.logo}
        alt={`${exp.company} logo`}
        className="company-logo w-16 h-16 object-contain rounded-md"
      />
      <div>
        <h3 className="role text-2xl font-semibold text-gray-800">{exp.role}</h3>
        <p className="company text-gray-500">
          {exp.company} · {exp.employmentType}
        </p>
      </div>
    </div>
    <p className="duration text-gray-400">{exp.duration}</p>
    {exp.description && exp.description.length > 0 && (
      <div className="description mt-2">
        {exp.description.map((desc: string, idx: number) => (
          <p key={idx} className="text-gray-300 text-sm mb-2">• {desc}</p>
        ))}
      </div>
    )}
    <div className="skills flex flex-wrap gap-2">
      {exp.skills.map((skill: string, idx: number) => (
        <span
          key={idx}
          className="skill-badge px-3 py-1 bg-gradient-to-r from-blue-200 to-purple-200 text-gray-800 font-medium rounded-full text-sm"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export default function Experience() {
  const workExperiences = experiences.filter((exp) => exp.type === "Work");
  const orgExperiences = organizations;

  return (
    <section id="experience" className="experience-section py-16 px-8 bg-gray-50">
      <h2 className="experience-neon">Experience</h2>
      {/* Work Experience Section */}
      <h4 className="orgheadline">Work Experience</h4>
      <div className="mb-16 w-full flex flex-col items-center">
        <div className="w-full max-w-7xl">
          <div className="experience-cards grid grid-cols-2 gap-10 mx-auto">

            {workExperiences.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} />
            ))}
          </div>
        </div>
      </div>

      {/* Organizations Section */}
      <h4 className="orgheadline">Organizations</h4>
      <div className="w-full flex justify-center mb-8">
        <div className="max-w-7xl w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full" style={{boxShadow: '0 0 20px rgba(34, 211, 238, 0.8), 0 0 40px rgba(34, 211, 238, 0.4)'}}></div>
      </div>
      {orgExperiences.length > 0 && (
        <>
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-7xl">
              <div className="experience-cards grid grid-cols-2 gap-10 mx-auto">
                {orgExperiences.map((org, index) => (
                  <ExperienceCard key={index} exp={org} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
