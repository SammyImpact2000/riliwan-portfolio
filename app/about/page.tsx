export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900">
            About Me
          </h1>

          <p className="text-slate-600 mt-4 text-lg">
            Get to know my journey, research interests, and aspirations.
          </p>
        </div>

        {/* About Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="flex justify-center">
            <img
              src="/Image/profile.jpg"
              alt="Riliwan Ogunranti"
              className="rounded-3xl shadow-2xl w-96"
            />
          </div>

          {/* Right */}
          <div>

            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Who I Am
            </h2>

            <p className="text-slate-700 leading-8 mb-6">
              I am <strong>Ogunranti Riliwan Olanrewaju</strong>, a final-year
              Cell Biology and Genetics student at the University of Lagos with
              a passion for computational biology, bioinformatics, molecular
              biology, and cancer genomics.
            </p>

            <p className="text-slate-700 leading-8 mb-6">
              My academic journey combines laboratory research with
              computational analysis. Through hands-on laboratory experience,
              genomics training, and bioinformatics projects, I have developed
              strong interests in using biological data to answer complex
              research questions.
            </p>

            <p className="text-slate-700 leading-8">
              My long-term goal is to contribute to precision medicine by
              integrating computational biology, artificial intelligence, and
              genomics to improve cancer diagnosis, treatment, and drug
              discovery.
            </p>

          </div>

        </div>

      </div>
    </main>
  );
}