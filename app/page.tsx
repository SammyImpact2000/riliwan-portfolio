import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <p className="text-blue-600 font-semibold mb-2">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl font-bold text-slate-900 leading-tight">
            Ogunranti <br />
            Riliwan Olanrewaju
          </h1>

          <h2 className="text-2xl text-blue-600 mt-4 font-semibold">
            Computational Biology • Bioinformatics • Cancer Genomics
          </h2>

          <p className="text-slate-600 mt-6 leading-8">
            Final-year Cell Biology and Genetics student passionate about
            computational biology, bioinformatics, and precision medicine.
            My goal is to contribute to cancer genomics research through
            data-driven biological discoveries.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/CV/Ogunranti_Riliwan_CV.pdf"
              download
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Download CV
            </a>

            <a
              href="https://www.linkedin.com/in/riliwan-ogunranti-1b0374204"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <Image
            src="/Image/profile.jpg"
            alt="Riliwan Ogunranti"
            width={400}
            height={480}
            className="rounded-3xl shadow-2xl w-80 h-auto"
            priority
          />
        </div>

      </div>
    </main>
  );
}