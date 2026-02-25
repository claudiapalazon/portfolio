import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { getDictionary, locales, defaultLocale, type Locale } from "@/lib/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = (locales as string[]).includes(rawLocale)
    ? (rawLocale as Locale)
    : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <>
      <Navigation dict={dict.navigation} locale={locale} />
      <main className="min-h-screen bg-background">
        <HeroSection dict={dict.hero} />
        <AboutSection dict={dict.about} locale={locale} />
        <ProjectsSection dict={dict.projects} locale={locale} />
        <ContactSection dict={dict.contact} />
        <Footer dict={dict.footer} navigation={dict.navigation} />
      </main>
    </>
  );
}
