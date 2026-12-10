import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Detail from "./pages/Detail.jsx";
import Results from "./pages/Results.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import { Theme } from "@radix-ui/themes";
import AddStudio from "./pages/AddStudio.jsx";
import TentangKami from "./pages/TentangKami.jsx";
import EditStudio from "./pages/EditStudio.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/tentang", element: <TentangKami /> },
      { path: "/detail/:id", element: <Detail /> },
      { path: "/hasil", element: <Results /> },
      { path: "/tambah", element: <AddStudio /> },
      { path: "/edit/:id", element: <EditStudio /> },
      { path: "/secret", element: <Login /> },
      { path: "/*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Theme>
      <RouterProvider router={router} />
    </Theme>
  </StrictMode>,
);
