import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/roadmap/")({
  component: RouteComponent,
});

function RouteComponent() {
    return <div>Roadmap Page</div>
}
