
import App from './App';
import AllAbout from './About/AllAbout';
import AllDownload from './Download/AllDownload'
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,RouterProvider,} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>
  },
  {
    path: "About",
    element: <AllAbout/>,
  },
  {
    path: "Download",
    element: <AllDownload/>,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);

