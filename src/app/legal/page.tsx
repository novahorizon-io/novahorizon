import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Nova Horizon",
};

export default function LegalPage() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="text-white/60 space-y-4 leading-relaxed">
          <p>
            Our full Privacy Policy is available as a PDF document. You can view
            or download it using the link below.
          </p>
          <a
            href="https://drive.google.com/file/d/1Sisa_Hlr6OraRdWcDOem_yJ3Evy0vI23/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent-purple hover:text-accent-purple/80 transition-colors"
          >
            View Privacy Policy (PDF) &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
