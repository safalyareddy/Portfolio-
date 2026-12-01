import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "@fontsource-variable/mona-sans/standard.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./styles/global.css";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";

// Reveal animations only hide content once JS is running (see .js in CSS).
document.documentElement.classList.add("js");

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      // Retired URLs from earlier versions of the site
      { path: "/projects/documind-ai", element: <Navigate to="/projects/askpdf" replace /> },
      { path: "/projects/hashmetrik", element: <Navigate to="/#experience" replace /> },
      { path: "/projects/:slug", element: <ProjectPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
