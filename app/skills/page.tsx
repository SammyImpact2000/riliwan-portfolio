export default function Skills() {
  return (
    <main className="min-h-screen bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-12">
          Technical Skills
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Bioinformatics
            </h2>

            <ul className="space-y-2">
              <li>Galaxy</li>
              <li>RNA-Seq Analysis</li>
              <li>Variant Calling</li>
              <li>NGS Workflow</li>
              <li>Sequence Analysis</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Programming
            </h2>

            <ul className="space-y-2">
              <li>Python</li>
              <li>R</li>
              <li>Git & GitHub</li>
              <li>VS Code</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Laboratory
            </h2>

            <ul className="space-y-2">
              <li>PCR</li>
              <li>DNA Extraction</li>
              <li>RNA Extraction</li>
              <li>Gel Electrophoresis</li>
              <li>Spectrophotometry</li>
            </ul>
          </div>

        </div>

      </div>
    </main>
  );
}