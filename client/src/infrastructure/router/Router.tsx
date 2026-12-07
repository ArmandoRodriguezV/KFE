import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../../presentation/pages/Home/Home";
import { UpdateProvider } from "../contexts/OrderUpdateContext";

function Root() {
    return (
        <>
            <UpdateProvider>
                <Outlet />
            </UpdateProvider>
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