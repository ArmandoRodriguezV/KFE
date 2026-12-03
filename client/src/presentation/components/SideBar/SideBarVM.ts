import { useNavigate } from "react-router-dom";
import { modules } from "../../../infrastructure/DI/DI"
import { removeToken } from "../../../infrastructure/storage/storage";
import { Router } from "../../../infrastructure/router/Router";

export default function useSideBarVM() {
    const nav = useNavigate();

    const logoutHandle = async () => {
        await modules.user.logoutUc.exec();
        removeToken();
        nav(Router.LOGIN);
    }

    return { logoutHandle }
}