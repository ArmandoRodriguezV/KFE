import { AddNewProductUc } from "../../modules/product/application/AddNewProdcutUc.js";
import { GetAllProductsUc } from "../../modules/product/application/GetAllProductsUc.js";
import { GetProductByIdYc } from "../../modules/product/application/GetProductByIdUc.js";
import { ProductController } from "../../modules/product/infrastructure/http/ProductController.js";
import { ProductRepositoryMySQL } from "../../modules/product/infrastructure/persistence/ProductRepositoryMySQL.js";
import { GetUserByUsernameUc } from "../../modules/user/application/GetUserByUsernameUc.js";
import { LoginUc } from "../../modules/user/application/LoginUc.js";
import { LogoutUc } from "../../modules/user/application/LogoutUc.js";
import { RegisterUc } from "../../modules/user/application/RegisterUc.js";
import { ValidateSessionUc } from "../../modules/user/application/ValidateSessionUc.js";
import { UserController } from "../../modules/user/infrastructure/http/UserController.js";
import { UserRepositoryMySQL } from "../../modules/user/infrastructure/persistence/UserRepositoryMySQL.js";
import { Auth } from "../../modules/user/infrastructure/security/Auth.js";

// Repositories
const productRepo = new ProductRepositoryMySQL();
const userRepo = new UserRepositoryMySQL();

// Use Cases
/* ====== Product ====== */
const addNewProductUc = new AddNewProductUc(productRepo);
const getAllProductsUc = new GetAllProductsUc(productRepo);
const getProductById = new GetProductByIdYc(productRepo);

/* ====== Auth ====== */
const validateSessionUc = new ValidateSessionUc(userRepo);
const loginUc = new LoginUc(userRepo);
const registerUc = new RegisterUc(userRepo);
const logoutUc = new LogoutUc(userRepo);
/* ====== USER ====== */
const getUserByUsernameUc = new GetUserByUsernameUc(userRepo);

// Controllers
const productController = new ProductController(addNewProductUc, getAllProductsUc, getProductById);

const userController = new UserController(loginUc, registerUc, getUserByUsernameUc, logoutUc);
const auth = new Auth(validateSessionUc);

// Exports
export {
    productController,
    userController,
    auth
}