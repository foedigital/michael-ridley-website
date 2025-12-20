import Hero from "@/components/Hero";
import TourPreview from "@/components/TourPreview";
import PodcastPreview from "@/components/PodcastPreview";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <TourPreview />
      <PodcastPreview />
      <Newsletter />
    </main>
  );
}
