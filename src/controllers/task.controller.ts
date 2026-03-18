import { Request, Response } from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  toggleTask,
} from "../services/task.service";

export const create = async (req: any, res: Response) => {
  try {
    const task = await createTask(req.user.userId, req.body);

    res.status(201).json({ success: true, data: task });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const getAll = async (req: any, res: Response) => {
  try {
    const result = await getTasks(req.user.userId, req.query);

    res.json({
      success: true,
      ...result, 
    });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const update = async (req: any, res: Response) => {
  try {
    const task = await updateTask(
      req.user.userId,
      req.params.id,
      req.body
    );

    res.json({ success: true, data: task });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const remove = async (req: any, res: Response) => {
  try {
    await deleteTask(req.user.userId, req.params.id);

    res.json({ success: true, message: "Deleted" });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const toggle = async (req: any, res: Response) => {
  try {
    const task = await toggleTask(req.user.userId, req.params.id);

    res.json({ success: true, data: task });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};