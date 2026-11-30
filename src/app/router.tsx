import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import SiteLayout from "../components/layout/SiteLayout";
import HomePage from "../pages/HomePage";

const AboutPage = lazy(() => import("../pages/AboutPage"));
const ProgramsPage = lazy(() => import("../pages/ProgramsPage"));
const EventsPage = lazy(() => import("../pages/EventsPage"));
const EventDetailPage = lazy(() => import("../pages/EventDetailPage"));
const GetInvolvedPage = lazy(() => import("../pages/GetInvolvedPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));
const DonatePage = lazy(() => import("../pages/DonatePage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

function deferred(element: React.ReactNode) {
  return <Suspense fallback={null}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: deferred(<AboutPage />) },
      { path: "/programs", element: deferred(<ProgramsPage />) },
      { path: "/events", element: deferred(<EventsPage />) },
      { path: "/events/:slug", element: deferred(<EventDetailPage />) },
      { path: "/get-involved", element: deferred(<GetInvolvedPage />) },
      { path: "/contact", element: deferred(<ContactPage />) },
      { path: "/donate", element: deferred(<DonatePage />) },
      { path: "*", element: deferred(<NotFoundPage />) },
    ],
  },
]);
