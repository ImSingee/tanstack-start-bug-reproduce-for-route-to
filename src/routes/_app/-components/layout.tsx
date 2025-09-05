import {Outlet} from "@tanstack/react-router";
import type {PropsWithChildren} from "react";
import {Link} from "@tanstack/react-router";
import {Route as FeedbackRoute} from "../feedback";
import {Route as RoadmapRoute} from "../roadmap";

export function Layout({children}: PropsWithChildren) {
    return (
        <div>
            <Header/>

            {children || <Outlet/>}
        </div>
    );
}

const menus = [
    {label: "Feedback", to: FeedbackRoute.to},
    {label: "Roadmap", to: RoadmapRoute.to},
] as const;

function Header() {
    return (
        <div style={{display: 'flex', gap: '1rem'}}>
            {menus.map((menu) => (
                <MenuItem key={menu.label} label={menu.label} to={menu.to}/>
            ))}
        </div>
    );
}

type MenuItemProps = {
    label: string;
    to: string;
};

function MenuItem({label, to}: MenuItemProps) {
    return (
        <Link to={to} activeProps={{"data-active": "true"}}>
            {label} (to: {to || 'undefined'})
        </Link>
    );
}
