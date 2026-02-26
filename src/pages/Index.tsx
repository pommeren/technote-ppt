import SlideShell from "@/components/SlideShell";
import HeroSlide from "@/components/slides/HeroSlide";
import Slide2aSlide from "@/components/slides/Slide2aSlide";
import Slide2bSlide from "@/components/slides/Slide2bSlide";
import Slide2cSlide from "@/components/slides/Slide2cSlide";
import Slide2dSlide from "@/components/slides/Slide2dSlide";
import Slide2eSlide from "@/components/slides/Slide2eSlide";
import Slide2fSlide from "@/components/slides/Slide2fSlide";
import BonusGeoSlide from "@/components/slides/BonusGeoSlide";
import TransitionSemantiqueSlide from "@/components/slides/TransitionSemantiqueSlide";
import VolumesSlide from "@/components/slides/VolumesSlide";
import ProblemeSlide from "@/components/slides/ProblemeSlide";
import ZoomToitureSlide from "@/components/slides/ZoomToitureSlide";
import ZoomVillesSlide from "@/components/slides/ZoomVillesSlide";
import PrixCeeSlide from "@/components/slides/PrixCeeSlide";
import DiagnosticSlide from "@/components/slides/DiagnosticSlide";
import TransitionAutoriteSlide from "@/components/slides/TransitionAutoriteSlide";
import BacklinksSlide from "@/components/slides/BacklinksSlide";
import SourcesSlide from "@/components/slides/SourcesSlide";
import StrategieSlide from "@/components/slides/StrategieSlide";
import PlanActionSlide from "@/components/slides/PlanActionSlide";
import TransitionSolutionSlide from "@/components/slides/TransitionSolutionSlide";
import HomepageSlide from "@/components/slides/HomepageSlide";
import PagesProduitsSlide from "@/components/slides/PagesProduitsSlide";
import SimulateurSlide from "@/components/slides/SimulateurSlide";
import PagesVillesSlide from "@/components/slides/PagesVillesSlide";
import BlogResteSlide from "@/components/slides/BlogResteSlide";
import RecapBudgetSlide from "@/components/slides/RecapBudgetSlide";
import ClosingSlide from "@/components/slides/ClosingSlide";

const slides = [
  <HeroSlide />,
  <Slide2aSlide />,
  <Slide2bSlide />,
  <Slide2cSlide />,
  <Slide2dSlide />,
  <Slide2eSlide />,
  <Slide2fSlide />,
  <BonusGeoSlide />,
  <TransitionSemantiqueSlide />,
  <VolumesSlide />,
  <ProblemeSlide />,
  <ZoomToitureSlide />,
  <ZoomVillesSlide />,
  <PrixCeeSlide />,
  <DiagnosticSlide />,
  <TransitionAutoriteSlide />,
  <BacklinksSlide />,
  <SourcesSlide />,
  <StrategieSlide />,
  <PlanActionSlide />,
  <TransitionSolutionSlide />,
  <HomepageSlide />,
  <PagesProduitsSlide />,
  <SimulateurSlide />,
  <PagesVillesSlide />,
  <BlogResteSlide />,
  <RecapBudgetSlide />,
  <ClosingSlide />,
];

const Index = () => {
  return <SlideShell slides={slides} />;
};

export default Index;
