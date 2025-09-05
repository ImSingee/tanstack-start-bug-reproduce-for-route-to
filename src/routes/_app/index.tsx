import { createFileRoute, redirect } from "@tanstack/react-router";

import { Route as FeedbackRoute } from "./feedback";
export const Route = createFileRoute("/_app/")({
  loader: ({ params }) => {
    throw redirect({
      to: FeedbackRoute.to,
      params,
    });
  },
});
