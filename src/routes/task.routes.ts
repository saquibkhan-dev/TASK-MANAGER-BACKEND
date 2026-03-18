import { Router } from "express";
import {
  create,
  getAll,
  update,
  remove,
  toggle,
} from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getAll);
router.post("/", create);
router.patch("/:id", update);
router.delete("/:id", remove);
router.patch("/:id/toggle", toggle);

export default router;