import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { GalleryPage } from "./pages/GalleryPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/gallery",
    Component: GalleryPage,
  },
]);
