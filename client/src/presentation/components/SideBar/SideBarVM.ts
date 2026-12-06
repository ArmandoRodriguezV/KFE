import { useNavigate } from "react-router-dom";
import { modules } from "../../../infrastructure/DI/DI"
import { removeToken } from "../../../infrastructure/storage/storage";
import { Router } from "../../../infrastructure/router/Router";
import { useEffect, useState } from "react";
import type { User } from "../../../domain/models/User";

export default function useSideBarVM() {
    const [profile, setProfile] = useState<User | null>(null);
    const nav = useNavigate();

    useEffect(() => {
        const load = async () => {
            await userHandle();
        }

        load();
    }, []);

    const logoutHandle = async () => {
        await modules.user.logoutUc.exec();
        removeToken();
        nav(Router.LOGIN);
    }

    const userHandle = async () => {
        const user = await modules.user.getProfileUc.exec();
        setProfile(user.payload);
    }

    return { logoutHandle, profile }
}