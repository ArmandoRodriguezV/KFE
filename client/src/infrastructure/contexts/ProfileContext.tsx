import { createContext, useContext, useState, type ReactNode } from "react";
import type { User } from "../../domain/models/User";

interface ProfileContextType {
    profile: User | null;
    setUser: (user: User) => void;
}

export const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<User | null>(null);
    const setUser = (user: User) => {
        setProfile(user);
    }

    return (
        <ProfileContext.Provider value={{ profile, setUser }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    return useContext(ProfileContext);
}