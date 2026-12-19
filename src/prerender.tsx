import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import routes from "./App";
import { articles } from "./data/articles";
import { pageMeta } from "./data/page-meta";

export const paths = ["/events", "/articles", ...articles.map(({ path }) => path)];

export function render(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const content = renderToString(<RouterProvider router={router} />);
  router.dispose();
  if (!content.includes('id="main-content"')) throw new Error(`Could not render ${path}`);
  return { ...pageMeta(path), content };
}
