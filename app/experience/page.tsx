export default function Experience() {
  const experiences = [
    {
      role: "Social Media Manager",
      organization: "Afribiolink Scientific",
      period: "2025 – Present",
      description:
        "Contributing to the communication and promotion of scientific training programs in bioinformatics, genomics, NGS, and computational biology.",
    },
    {
      role: "Molecular Biology Research Intern",
      organization: "Molecular Biology Research Laboratory, LUTH",
      period: "2025",
      description:
        "Gained practical laboratory experience in DNA and RNA extraction, PCR, gel electrophoresis, centrifugation, sample preparation, labeling, and laboratory documentation.",
    },
    {
      role: "SAT & GCSE Tutor",
      organization: "Independent Tutoring",
      period: "2023 – Present",
      description:
        "Tutored secondary and pre-university students in science and mathematics, supporting students through structured lessons, problem-solving, and examination preparation.",
    },
    {
      role: "Sport Secretary",
      organization: "Faculty of Life Sciences, University of Lagos",
      period: "2025 – Present",
      description:
        "Served as Sport Secretary and contributed to student leadership and sporting activities, including the organization of the maiden Dean's Game involving multiple departments.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 pt-32 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900">
            Experience
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Research, leadership, teaching, and professional experience.
          </p>
        </div>

        <div className="space-y-8">

          {experiences.map((experience, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">

                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {experience.role}
                  </h2>

                  <p className="text-blue-600 font-semibold mt-2">
                    {experience.organization}
                  </p>
                </div>

                <span className="text-slate-500 font-medium">
                  {experience.period}
                </span>

              </div>

              <p className="mt-5 text-slate-700 leading-8">
                {experience.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}