import type { ReactElement } from "react";
import { getToken } from "../storage/storage";
import { Navigate } from "react-router-dom";
import { Router } from "./Router";

interface IRouterProtection {
    child: ReactElement
}

export default function RouterProtection(props: IRouterProtection) {
    const token = getToken();

    if (!token)
        return <Navigate to={Router.LOGIN} replace />

    return props.child;
}