import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/_app/feedback/")({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Feedback Page</div>
}
