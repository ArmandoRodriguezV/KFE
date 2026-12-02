import { LoginUc } from "../../application/user/LoginUc";
import { UserRepositoryImpl } from "../modules/user/UserRepositoryImpl";

// repositories
const userRepo = new UserRepositoryImpl();

// Use cases
const loginUc = new LoginUc(userRepo);

export const modules = {
    user: {
        loginUc
    }
}