export default function Projects() {
  const projects = [
    {
      title: "Antisickling Potential of Theobroma cacao Stem Bark",
      category: "Research Project",
      description:
        "Investigated the antisickling activity of aqueous and ethanolic extracts using polymerization inhibition, osmotic fragility and sickling reversal assays.",
      tools: "PCR • Spectrophotometry • GraphPad Prism • Laboratory Research",
    },
    {
      title: "Computational Drug Discovery for Sickle Cell Disease",
      category: "Bioinformatics",
      description:
        "Performed molecular docking of phytochemicals identified by GC-MS against sickle-cell-related protein targets to identify potential therapeutic compounds.",
      tools: "PubChem • Chimera • Discovery Studio • PDB",
    },
    {
      title: "Cancer Genomics & RNA-Seq Analysis",
      category: "Bioinformatics",
      description:
        "Completed practical genomic analyses involving RNA-Seq workflows, variant calling, and sequence analysis using Galaxy and public datasets.",
      tools: "Galaxy • RNA-Seq • NCBI • Variant Calling",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-slate-900">
            Featured Projects
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Research and Bioinformatics projects demonstrating my scientific,
            laboratory, and computational skills.
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <span className="text-blue-600 font-semibold">
                {project.category}
              </span>

              <h2 className="text-3xl font-bold mt-2 text-slate-900">
                {project.title}
              </h2>

              <p className="mt-4 text-slate-700 leading-8">
                {project.description}
              </p>

              <div className="mt-6">
                <span className="font-semibold text-slate-900">Tools:</span>{" "}
                <span className="text-slate-600">{project.tools}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}