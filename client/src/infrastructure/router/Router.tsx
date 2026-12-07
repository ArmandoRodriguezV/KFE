import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../../presentation/pages/Home/Home";
import { NotificationsProvider } from "../contexts/NotificationsContext";
import { UpdateProvider } from "../contexts/OrderUpdateContext";

function Root() {
    return (
        <>
            <NotificationsProvider>
                <UpdateProvider>
                    <Outlet />
                </UpdateProvider>
            </NotificationsProvider>
        </>
    );
}

export class Router {
    static HOME = "/";

    static router = createBrowserRouter([
        {
            element: <Root />,
            children: [
                {
                    path: this.HOME,
                    element: <Home />
                },
            ]
        }
    ]);
}