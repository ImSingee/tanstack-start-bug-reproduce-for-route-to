import {createRootRoute, HeadContent, Scripts} from "@tanstack/react-router";
import type * as React from "react";
import {Layout} from "~routes/_app/-components/layout.tsx";
import {TanStackDevtools} from "@tanstack/react-devtools";
import {TanStackRouterDevtoolsPanel} from "@tanstack/react-router-devtools";


export const Route = createRootRoute({
    head: () => ({
        meta: [
            {
                charSet: "utf-8",
            },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            {
                title: "Tanstack Start Bug Reproduce",
            },
        ],
    }),
    shellComponent: RootDocument,
    notFoundComponent: () => {
        return (
            <Layout>
                <div>404 Not Found</div>
            </Layout>
        );
    },
});

function RootDocument({children}: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <head>
            <HeadContent/>
        </head>
        <body>
        {children}

        <Devtools/>
        <Scripts/>
        </body>
        </html>
    );
}


function Devtools() {
    return (
        <TanStackDevtools
            config={{
                position: "bottom-right",
            }}
            plugins={[
                {
                    name: "TanStack Router",
                    render: <TanStackRouterDevtoolsPanel/>,
                },
            ]}
        />
    );
}
