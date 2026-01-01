type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
};

const publications: Publication[] = [
  {
    title:
      "CUET_Zenith at LLMs4OL 2025 Task C: Hybrid Embedding-LLM Architectures for Taxonomy Discovery",
    authors: "Rehenuma Ilman, Mehreen Rahman, Samia Rahman",
    venue: "Open Conference Proceedings (LLMs4OL 2025)",
    year: "2025",
  },
  {
    title:
      "CUET_Zahra_Duo@Mahed 2025: Hate and Hope Speech Detection in Arabic Social Media Content using Transformer",
    authors:
      "Walisa Alam, Mehreen Rahman, Shawly Ahsan, Mohammed Moshiul Hoque",
    venue:
      "Proceedings of the Third Arabic Natural Language Processing Conference (ArabicNLP 2025 – Shared Tasks)",
    year: "2025",
  },
  {
    title: "CUET_12033@LT-EDI-2025: Misogyny Detection",
    authors:
      "Mehreen Rahman, Faozia Fariha, Nabilah Tabassum, Samia Rahman, Hasan Murad",
    venue:
      "Proceedings of the 5th Conference on Language, Data and Knowledge (LT-EDI 2025)",
    year: "2025",
  },
  {
    title:
      "Endeavour: A Migrant Worker Assistance Mobile Application with Recruit Agency Search, Emigration, Overseas Employment Help Features",
    authors:
      "Mahfuzulhoq Chowdhury, Salman Farsi, Ratnajit Dhar, Adid Rahman, Mehreen Rahman, Md Sagor Chowdhury",
    venue:
      "2025 International Conference on Computing for Sustainability and Intelligent Future (COMP-SIF)",
    year: "2025",
  },
];

/* =======================
   CARD COMPONENT
======================= */

const PublicationCard = ({ pub }: { pub: Publication }) => {
  return (
    <div className="flex flex-row p-6 bg-[#1e1e1e] rounded-2xl glow-card">
      <div>
        <h3 className="text-white text-lg font-semibold leading-snug mb-3">
          {pub.title}
        </h3>

        <p className="text-gray-300 text-sm mb-2">
          <span className="text-gray-400 font-semibold">Authors:</span>{" "}
          {pub.authors}
        </p>

        <p className="text-gray-400 text-sm italic">
          {pub.venue} · {pub.year}
        </p>
      </div>
    </div>
  );
};

/* =======================
   MAIN SECTION
======================= */

export default function Publications() {
  return (
    <section id="publications" className="py-16 px-6 bg-gray-50">
      <h2 className="experience-neon mb-10 text-center">
        Publications
      </h2>

      <div className="publication-cards md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {publications.map((pub, index) => (
          <PublicationCard key={index} pub={pub} />
        ))}
      </div>
    </section>
  );
}
