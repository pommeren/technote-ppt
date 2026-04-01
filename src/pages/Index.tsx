import SlideShell from "@/components/SlideShell";
import SEOHeroSlide from "@/components/slides/SEOHeroSlide";
import TroisPiliersSlide from "@/components/slides/TroisPiliersSlide";
import PilierTechniqueSlide from "@/components/slides/PilierTechniqueSlide";
import PilierContenuSlide from "@/components/slides/PilierContenuSlide";
import PilierAutoriteSlide from "@/components/slides/PilierAutoriteSlide";
import ConceptMotCleSlide from "@/components/slides/ConceptMotCleSlide";
import AnalyseGeneriqueSlide from "@/components/slides/AnalyseGeneriqueSlide";
import ConcurrentsSlide from "@/components/slides/ConcurrentsSlide";
import NicheAudiovisuelSlide from "@/components/slides/NicheAudiovisuelSlide";
import PourquoiYAllerSlide from "@/components/slides/PourquoiYAllerSlide";
import ArchitectureContenuSlide from "@/components/slides/ArchitectureContenuSlide";
import PagesPiliersSlide from "@/components/slides/PagesPiliersSlide";
import PagesSecondairesSlide from "@/components/slides/PagesSecondairesSlide";
import ContenuBlogSlide from "@/components/slides/ContenuBlogSlide";

const slides = [
  <SEOHeroSlide />,
  <TroisPiliersSlide />,
  <PilierTechniqueSlide />,
  <PilierContenuSlide />,
  <PilierAutoriteSlide />,
  <ConceptMotCleSlide />,
  <AnalyseGeneriqueSlide />,
  <ConcurrentsSlide />,
  <NicheAudiovisuelSlide />,
  <PourquoiYAllerSlide />,
  <ArchitectureContenuSlide />,
  <PagesPiliersSlide />,
  <PagesSecondairesSlide />,
  <ContenuBlogSlide />,
];

const Index = () => {
  return <SlideShell slides={slides} />;
};

export default Index;
