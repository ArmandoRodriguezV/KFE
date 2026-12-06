import { createBrowserRouter, Outlet } from "react-router-dom";
import Login from '../../presentation/pages/Login/Login'
import Home from "../../presentation/pages/Home/Home";
import RouterProtection from "./RouterProtection";
import { NotificationsProvider } from "../contexts/NotificationsContext";

function Root() {
    return (
        <>
            <NotificationsProvider>
                <Outlet />
            </NotificationsProvider>
        </>
    );
}

export class Router {
    static LOGIN = "/";
    static HOME = "/home"

    static router = createBrowserRouter([
        {
            element: <Root />,
            children: [
                {
                    path: this.LOGIN,
                    element: <Login />
                },
                {
                    path: this.HOME,
                    element: <RouterProtection child={<Home />} />
                }
            ]
        }
    ]);
}