import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY_SECTIONS } from "@/data/teamData";
import CtaBanner from "@/components/home/CtaBanner";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio Gallery | Digital In App – Dehradun",
  description:
    "Inside Digital In App Dehradun: engineering collaboration, Fun Fridays, Grand Opening milestones, and team culture.",
};

export default async function GalleryPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Life at Digital In App"
            title="Inside Our Dehradun"
            highlight="Studio & Culture"
            description="Moments from engineering sprints, grand branch openings, and team celebrations across Dehradun."
          />

          <div className="mt-14 space-y-16">
            {GALLERY_SECTIONS.map((sec) => (
              <div key={sec.title}>
                <div className="mb-6 border-l-2 border-cyan-400 pl-4">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {sec.title}
                  </h2>
                  <p className="text-sm text-slate-400">{sec.subtitle}</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sec.images.map((img) => (
                    <div
                      key={img.src}
                      className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-3"
                    >
                      <div className="overflow-hidden rounded-2xl">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={560}
                          height={400}
                          className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
