import { createBrowserRouter } from "react-router-dom";
import Home from '../../presentation/pages/Home/Home'

export class Router {
    static HOME = "/";

    static router = createBrowserRouter([
        {
            path: this.HOME,
            element: <Home />
        }
    ]);
}