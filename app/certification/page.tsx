export default function Certifications() {
  const certificates = [
    {
      title: "Undergraduate Cancer Genomics Short Course",
      organization: "The Jackson Laboratory",
      year: "2026",
    },
    {
      title: "Cancer Biology",
      organization: "Johns Hopkins University",
      year: "2025",
    },
    {
      title: "Bioinformatics Training",
      organization: "Afribiolink Scientific",
      year: "2025",
    },
    {
      title: "HackBio Training",
      organization: "HackBio",
      year: "2025",
    },
    {
      title: "Data Science",
      organization: "MIT OpenCourseWare",
      year: "2025",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 pt-32 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900">
            Certifications
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Selected certifications and professional training in
            bioinformatics, genomics, cancer biology, and data science.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <div className="flex justify-between items-start gap-4">

                <div>
                  <p className="text-blue-600 font-semibold">
                    {certificate.organization}
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-2">
                    {certificate.title}
                  </h2>
                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {certificate.year}
                </span>

              </div>

              <div className="mt-6">
                <button
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Certificate
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </main>
  );
}