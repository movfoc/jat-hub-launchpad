import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import NewsMicrosoftLondon from "./pages/NewsMicrosoftLondon";
import NewsPartTimeFair from "./pages/NewsPartTimeFair";
import NewsAIMarketing from "./pages/NewsAIMarketing";
import NewsEsportsVisit from "./pages/NewsEsportsVisit";
import NewsOVHcloud from "./pages/NewsOVHcloud";
import NewsHouseOfLords from "./pages/NewsHouseOfLords";
import NewsGameJam from "./pages/NewsGameJam";
import NewsUCLSummit from "./pages/NewsUCLSummit";
import BHFTraining from "./pages/BHFTraining";
import XPlore from "./pages/XPlore";
import XPlore2026 from "./pages/XPlore2026";
import XPloreTracks from "./pages/XPloreTracks";
import XPloreChallenge from "./pages/XPloreChallenge";
import EventHistory from "./pages/EventHistory";
import NewsIndex from "./pages/NewsIndex";
import RobloxWorkshop from "./pages/RobloxWorkshop";
import NewsBarclaysAI100 from "./pages/NewsBarclaysAI100";
import NewsCambridgeRealityX from "./pages/NewsCambridgeRealityX";
import NewsMemoryWellbeing from "./pages/NewsMemoryWellbeing";
import NewsUCLDemoDay from "./pages/NewsUCLDemoDay";
import NewsWorldSickleCellDay from "./pages/NewsWorldSickleCellDay";
import NewsSpecialSchoolOpenDay from "./pages/NewsSpecialSchoolOpenDay";
import NewsBristolAIGameWorkshop from "./pages/NewsBristolAIGameWorkshop";
import NewsBalloonOceanFunRun from "./pages/NewsBalloonOceanFunRun";
import NewsVineCentreAIWorkshop from "./pages/NewsVineCentreAIWorkshop";
import NewsGuildfordCharityFair from "./pages/NewsGuildfordCharityFair";
import NIHR from "./pages/NIHR";
import BePartOfResearch from "./pages/BePartOfResearch";
import FutureOfYouth from "./pages/FutureOfYouth";
import FutureOfYouthPrivacy from "./pages/FutureOfYouthPrivacy";
import YouthGuildfordFloorPlan from "./pages/YouthGuildfordFloorPlan";
import AIGameCreators from "./pages/AIGameCreators";
import WSTC from "./pages/WSTC";
import IWCup from "./pages/IWCup";
import IWCupLayout from "./components/IWCupLayout";
import IWCupInformation from "./pages/IWCupInformation";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/bhf-training" element={<BHFTraining />} />
          <Route path="/news" element={<NewsIndex />} />
          <Route path="/news/microsoft-london" element={<NewsMicrosoftLondon />} />
          <Route path="/news/parttime-fair" element={<NewsPartTimeFair />} />
          <Route path="/news/ai-marketing" element={<NewsAIMarketing />} />
          <Route path="/news/esports-visit" element={<NewsEsportsVisit />} />
          <Route path="/news/ovhcloud-london" element={<NewsOVHcloud />} />
          <Route path="/news/house-of-lords" element={<NewsHouseOfLords />} />
          <Route path="/news/game-jam" element={<NewsGameJam />} />
          <Route path="/news/ucl-summit" element={<NewsUCLSummit />} />
          <Route path="/news/barclays-ai100" element={<NewsBarclaysAI100 />} />
          <Route path="/news/cambridge-realityx" element={<NewsCambridgeRealityX />} />
          <Route path="/news/memory-wellbeing" element={<NewsMemoryWellbeing />} />
          <Route path="/news/ucl-demo-day" element={<NewsUCLDemoDay />} />
          <Route path="/news/world-sickle-cell-day" element={<NewsWorldSickleCellDay />} />
          <Route path="/news/special-school-open-day" element={<NewsSpecialSchoolOpenDay />} />
          <Route path="/news/bristol-ai-game-workshop" element={<NewsBristolAIGameWorkshop />} />
          <Route path="/news/balloon-ocean-fun-run" element={<NewsBalloonOceanFunRun />} />
          <Route path="/news/vine-centre-ai-workshop" element={<NewsVineCentreAIWorkshop />} />
          <Route path="/news/guildford-charity-fair" element={<NewsGuildfordCharityFair />} />
          <Route path="/xplore" element={<XPlore />} />
          <Route path="/xplore2026" element={<XPlore2026 />} />
          <Route path="/xplore/tracks" element={<XPloreTracks />} />
          <Route path="/xplore/challenge" element={<XPloreChallenge />} />
          <Route path="/events" element={<EventHistory />} />
          <Route path="/roblox-workshop" element={<RobloxWorkshop />} />
          <Route path="/nihr" element={<NIHR />} />
          <Route path="/bepartofresearch" element={<BePartOfResearch />} />
          <Route path="/future-of-youth" element={<FutureOfYouth />} />
          <Route path="/future-of-youth/privacy-policy" element={<FutureOfYouthPrivacy />} />
          <Route path="/future-of-youth/guildford-floor-plan" element={<YouthGuildfordFloorPlan />} />
          <Route path="/future-of-us" element={<Navigate to="/future-of-youth" replace />} />
          <Route path="/ai-game-creators" element={<AIGameCreators />} />
          <Route path="/wstc" element={<WSTC />} />
          <Route path="/iwcup" element={<IWCupLayout />}>
            <Route index element={<IWCup />} />
            <Route path="about" element={<IWCupInformation page="about" />} />
            <Route path="competition" element={<IWCupInformation page="competition" />} />
            <Route path="venue" element={<IWCupInformation page="venue" />} />
            <Route path="awards" element={<IWCupInformation page="awards" />} />
            <Route path="safeguarding" element={<IWCupInformation page="safeguarding" />} />
            <Route path="sponsor" element={<IWCupInformation page="sponsor" />} />
            <Route path="partnership" element={<Navigate to="/iwcup/sponsor" replace />} />
            <Route path="privacy" element={<IWCupInformation page="privacy" />} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
