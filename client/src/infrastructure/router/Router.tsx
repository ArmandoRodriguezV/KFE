import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../../presentation/pages/Home/Home";
import { UpdateProvider } from "../contexts/OrderUpdateContext";
import ProductsView from "../../presentation/pages/ProductsView/ProductsView";
import Dashboard from "../../presentation/pages/Dashboard/Dashboard";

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
    static PRODUCTS = "/products";
    static DASHBOARD = "/dashboard";

    static router = createBrowserRouter([
        {
            element: <Root />,
            children: [
                {
                    path: this.HOME,
                    element: <Home />
                },
                {
                    path: this.PRODUCTS,
                    element: <ProductsView />
                },
                {
                    path: this.DASHBOARD,
                    element: <Dashboard />
                }
            ]
        }
    ]);
}