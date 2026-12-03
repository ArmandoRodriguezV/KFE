import { createBrowserRouter, Outlet } from "react-router-dom";
import { ProfileProvider } from "../contexts/ProfileContext";
import Login from '../../presentation/pages/Login/Login'
import Home from "../../presentation/pages/Home/Home";

function Root() {
    return (
        <>
            <ProfileProvider>
                <Outlet />
            </ProfileProvider>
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
                    element: <Home />
                }
            ]
        }
    ]);
}