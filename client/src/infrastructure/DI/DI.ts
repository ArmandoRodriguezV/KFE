import { GetAllProductsUc } from "../../application/product/GetAllProductsUc";
import { GetProfileUc } from "../../application/user/GetProfileUc";
import { LoginUc } from "../../application/user/LoginUc";
import { LogoutUc } from "../../application/user/LogoutUc";
import { ProductRepositoryImpl } from "../modules/product/ProductRepositoryImpl";
import { UserRepositoryImpl } from "../modules/user/UserRepositoryImpl";

// repositories
const userRepo = new UserRepositoryImpl();
const productRepo = new ProductRepositoryImpl();

// Use cases
// == User ==
const loginUc = new LoginUc(userRepo);
const getProfileUc = new GetProfileUc(userRepo);
const logoutUc = new LogoutUc(userRepo);

// == Products ==
const getAllProductsUc = new GetAllProductsUc(productRepo);

export const modules = {
    user: {
        loginUc,
        getProfileUc,
        logoutUc
    },
    product: {
        getAllProductsUc
    }
}