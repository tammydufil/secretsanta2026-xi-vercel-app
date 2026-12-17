import HeroSection from "./sections/hero-section";
import Header from "./sections/header";
import LogoCloudSection from "./sections/logo-cloud-section";
import FeatureGridSection from "./sections/feature-grid-section";
import Footer from "./sections/footer";

export default function Page() {
  return (
    <>
      <HeroSection />
      <div className="h-full min-h-screen block relative bg-background" data-cid="n14">
        <Header />
        <LogoCloudSection />
        <FeatureGridSection />
        <Footer />
      </div>
    </>
  );
}
