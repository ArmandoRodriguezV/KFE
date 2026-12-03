import { GetProfileUc } from "../../application/user/GetProfileUc";
import { LoginUc } from "../../application/user/LoginUc";
import { LogoutUc } from "../../application/user/LogoutUc";
import { UserRepositoryImpl } from "../modules/user/UserRepositoryImpl";

// repositories
const userRepo = new UserRepositoryImpl();

// Use cases
const loginUc = new LoginUc(userRepo);
const getProfileUc = new GetProfileUc(userRepo);
const logoutUc = new LogoutUc(userRepo);

export const modules = {
    user: {
        loginUc,
        getProfileUc,
        logoutUc
    }
}