import Hero from "@/components/Hero";
import StandUpPreview from "@/components/StandUpPreview";
import TourPreview from "@/components/TourPreview";
import PodcastPreview from "@/components/PodcastPreview";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <StandUpPreview />
      <TourPreview />
      <PodcastPreview />
      <Newsletter />
    </main>
  );
}
