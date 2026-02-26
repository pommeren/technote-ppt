import SlideShell from "@/components/SlideShell";
import HeroSlide from "@/components/slides/HeroSlide";
import ObjectifSlide from "@/components/slides/ObjectifSlide";
import PiliersSlide from "@/components/slides/PiliersSlide";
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
import ClosingSlide from "@/components/slides/ClosingSlide";

const slides = [
  <HeroSlide />,
  <ObjectifSlide />,
  <PiliersSlide />,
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
  <ClosingSlide />,
];

const Index = () => {
  return <SlideShell slides={slides} />;
};

export default Index;
