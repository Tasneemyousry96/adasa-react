
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./Components/Layout";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";
import NotFound from "./Pages/NotFound";

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "blog",
          element: <Blog />,
        },
        {
          path: "blog/:id",
          element: <BlogDetails />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ]);

  return <RouterProvider router={Router} />;
}

