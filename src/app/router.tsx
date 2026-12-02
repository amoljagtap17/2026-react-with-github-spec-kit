import { createBrowserRouter } from "react-router";
import LoadingState from "../components/common/LoadingState";
import RouteError from "../components/common/RouteError";
import AppLayout from "../components/layout/AppLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    HydrateFallback: LoadingState,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          {
            index: true,
            lazy: () =>
              import("../pages/HomePage").then((m) => ({
                Component: m.default,
              })),
          },
          {
            path: "posts",
            lazy: () =>
              import("../pages/PostsPage").then((m) => ({
                Component: m.default,
              })),
          },
          {
            path: "posts/new",
            lazy: () =>
              import("../pages/NewPostPage").then((m) => ({
                Component: m.default,
              })),
          },
          {
            path: "profile",
            lazy: () =>
              import("../pages/ProfilePage").then((m) => ({
                Component: m.default,
              })),
          },
          {
            path: "*",
            lazy: () =>
              import("../pages/NotFoundPage").then((m) => ({
                Component: m.default,
              })),
          },
        ],
      },
    ],
  },
]);
