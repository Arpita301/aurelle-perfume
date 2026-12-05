import CollectionsHero from "@/components/collections/CollectionsHero";
import CollectionGrid from "@/components/collections/CollectionGrid";
// import TrustBar from "@/components/collections/TrustBar";


export const metadata = {
  title: "Collections | AURELLE",
  description:
    "Explore AURELLE's exclusive fragrance collections, crafted for every mood and moment.",
};

export default function CollectionsPage() {
  return (
    <main className="bg-bg">
      <CollectionsHero />
      <CollectionGrid />
      
    </main>
  );
}