import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../../presentation/pages/Home/Home";
import { UpdateProvider } from "../contexts/OrderUpdateContext";
import ProductsView from "../../presentation/pages/ProductsView/ProductsView";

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
                }
            ]
        }
    ]);
}