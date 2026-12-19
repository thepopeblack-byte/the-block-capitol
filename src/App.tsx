import "./App.css";
import "./app/pages/editorial.css";
import type { RouteObject } from "react-router-dom";
import HomePage from "./components/main";
import NotFound from "./app/pages/not-found";
import EventsPage from "./app/pages/events";
import ArticlesPage, { ArticlePage } from "./app/pages/articles";
import RootLayout from "./layouts/layout";

const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/events", element: <EventsPage /> },
      { path: "/articles", element: <ArticlesPage /> },
      { path: "/articles/:slug", element: <ArticlePage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;
