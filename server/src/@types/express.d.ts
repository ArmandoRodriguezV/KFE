import type { User } from "../modules/user/domain/models/User.ts";

declare global {
    namespace Express {
        interface Request {
            user?: User
        }
    }
}