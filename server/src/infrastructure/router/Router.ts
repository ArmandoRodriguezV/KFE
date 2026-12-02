import { Router } from "express";
import managerialRouter from "../../modules/managerial/infrastructure/ManagerialRouter.js";

const router = Router();

router.use('/managerial', managerialRouter);

export default router;