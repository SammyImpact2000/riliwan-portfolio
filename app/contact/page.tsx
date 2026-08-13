export default function Contact() {
  return (
    <main className="min-h-screen bg-slate-100 pt-32 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900">
            Contact Me
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Interested in research, collaboration, or opportunities?
            I would love to connect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Let's Connect
            </h2>

            <p className="mt-4 text-slate-600 leading-8">
              I am open to opportunities in bioinformatics, computational
              biology, cancer genomics, research, internships, and
              scientific collaboration.
            </p>

            <div className="mt-8 space-y-4">

              <a
                href="mailto:ogunrantiriliwan@gmail.com"
                className="block text-blue-600 hover:text-blue-800 transition"
              >
                📧 ogunrantiriliwan@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/riliwan-ogunranti-1b0374204"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-blue-600 hover:text-blue-800 transition"
              >
                🔗 LinkedIn
              </a>

            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Areas of Interest
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Bioinformatics
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Cancer Genomics
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Computational Biology
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Genomics
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Precision Medicine
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Molecular Biology
              </span>

            </div>
          </div>

        </div>

      </div>
    </main>
  );
}