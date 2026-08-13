import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Riliwan Ogunranti",
  description: "Computational Biology & Bioinformatics Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50">

        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

            <Link
              href="/"
              className="text-2xl font-bold text-blue-600"
            >
              Riliwan Ogunranti
            </Link>

            <div className="flex items-center gap-8 font-medium">

              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>

              <Link href="/about" className="hover:text-blue-600">
                About
              </Link>

              <Link href="/skills" className="hover:text-blue-600">
                Skills
              </Link>

              <Link href="/projects" className="hover:text-blue-600">
                Projects
              </Link>

              <Link href="/experience" className="hover:text-blue-600">
                Experience
              </Link>

              <Link href="/contact" className="hover:text-blue-600">
                Contact
              </Link>

              <a
                href="/CV/Ogunranti_Riliwan_CV.pdf"
                download
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                CV
              </a>

            </div>
          </div>
        </nav>

        {children}

      </body>
    </html>
  );
}