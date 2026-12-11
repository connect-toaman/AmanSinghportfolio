import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { contactData } from '@/data/contact';

export function ContactSection() {
  const whatsappUrl =
    contactData.whatsappPublic && contactData.whatsappNumber
      ? `https://wa.me/${contactData.whatsappNumber.replace(/\D/g, '')}`
      : undefined;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="section-viewport w-full border-t border-silver/10"
    >
      <div className="container-editorial">
        <SectionHeader
          index="05"
          eyebrow="Initiate"
          title="Let’s Build Together"
          subtitle="Open to full-time software engineering roles, remote opportunities, freelance projects, and international collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div data-reveal className="glass-panel p-8 sm:p-10 lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-ash">
                Direct Email
              </span>
              <a
                href={`mailto:${contactData.email}`}
                className="mt-3 block break-all text-2xl sm:text-4xl font-display font-semibold text-platinum hover:text-silver transition-colors"
              >
                {contactData.email}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href={`mailto:${contactData.email}`} variant="primary">
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </MagneticButton>

              {contactData.resumePath ? (
                <MagneticButton href={contactData.resumePath} download variant="secondary">
                  <FileText className="h-4 w-4" />
                  <span>Download Resume</span>
                </MagneticButton>
              ) : (
                <span className="inline-flex items-center gap-2 border border-silver/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ash">
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF Pending Upload</span>
                </span>
              )}
            </div>
          </div>

          <div
            data-reveal
            className="glass-panel p-8 sm:p-10 lg:col-span-5 flex flex-col justify-between gap-4"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ash">
              Verified Channels
            </span>

            <div className="divide-y divide-silver/10">
              <a
                href={contactData.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-platinum hover:text-silver transition-colors"
              >
                <span className="font-display text-lg">GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-platinum hover:text-silver transition-colors"
              >
                <span className="font-display text-lg">LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {contactData.instagram ? (
                <a
                  href={contactData.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3.5 text-platinum hover:text-silver transition-colors"
                >
                  <span className="font-display text-lg">Instagram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <div className="flex items-center justify-between py-3.5 text-ash">
                  <span className="font-display text-base">Instagram</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Pending</span>
                </div>
              )}

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3.5 text-platinum hover:text-silver transition-colors"
                >
                  <span className="font-display text-lg">WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <div className="flex items-center justify-between py-3.5 text-ash">
                  <span className="font-display text-base">WhatsApp</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Pending</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
