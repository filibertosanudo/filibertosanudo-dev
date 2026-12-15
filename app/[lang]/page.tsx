import { notFound } from "next/navigation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import FloatingCta from "@/components/FloatingCta";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { siteUrl } from "@/lib/site";
import Services from "@/components/Services";
import { getDictionary, hasLocale } from "@/lib/i18n/dictionary";
import { profile } from "@/lib/profile";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Tells search engines this is a person offering web development work, with the
  // services listed on the page.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: profile.name,
    url: `${siteUrl}/${lang}`,
    description: dict.meta.description,
    areaServed: "Latin America",
    telephone: `+${profile.whatsapp}`,
    founder: {
      "@type": "Person",
      name: profile.name,
      jobTitle: dict.hero.eyebrow,
      sameAs: [profile.githubUrl, profile.linkedinUrl],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.servicesSection.title,
      itemListElement: dict.servicesSection.offers.map((offer) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offer.title, description: offer.body },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero lang={lang} dict={dict} />
      <Projects dict={dict} lang={lang} />
      <Services dict={dict} lang={lang} />
      <About dict={dict} />
      <Experience dict={dict} />
      <Education dict={dict} />
      <Contact dict={dict} />
      <FloatingCta label={dict.hero.ctaLabel} />
    </>
  );
}
