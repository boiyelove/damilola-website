import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";
import { Home } from "./components/home";
import { DreamSection } from "./components/dream-section";
import { BuildSection } from "./components/build-section";
import { ShipSection } from "./components/ship-section";
import { LeadSection } from "./components/lead-section";
import { LearnSection } from "./components/learn-section";
import { EvolveSection } from "./components/evolve-section";
import { EssayPost } from "./components/essay-post";
import { CaseStudyDetail } from "./components/case-study-detail";
import { JournalPost } from "./components/journal-post";
import { About } from "./components/about";
import { OpenRoles } from "./components/open-roles";
import { RoleDetail } from "./components/role-detail";
import { NotFound } from "./components/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "dream", Component: DreamSection },
      { path: "build", Component: BuildSection },
      { path: "ship", Component: ShipSection },
      { path: "lead", Component: LeadSection },
      { path: "learn", Component: LearnSection },
      { path: "evolve", Component: EvolveSection },
      { path: "dream/:id", Component: EssayPost },
      { path: "build/:id", Component: CaseStudyDetail },
      { path: "evolve/:id", Component: JournalPost },
      { path: "about", Component: About },
      { path: "roles", Component: OpenRoles },
      { path: "roles/:id", Component: RoleDetail },
      { path: "*", Component: NotFound },
    ],
  },
]);