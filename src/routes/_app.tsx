import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "./_app/-components/layout.tsx";

export const Route = createFileRoute("/_app")({
  component: Layout,
});
