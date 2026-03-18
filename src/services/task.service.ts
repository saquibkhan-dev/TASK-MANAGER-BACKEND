import prisma from "../config/db";

export const createTask = async (userId: string, data: any) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      userId,
    },
  });
};

export const getTasks = async (userId: string, query: any) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const status = query.status;
  const search = query.search;

  const skip = (page - 1) * limit;

  const filters: any = {
    userId: userId,
  };

  if (status) {
    filters.status = status;
  }

  if (search) {
    filters.title = {
      contains: search,
      mode: "insensitive",
    };
  }

  const tasks = await prisma.task.findMany({
    where: filters,
    skip: skip,
    take: limit,
    orderBy: { createdAt: "desc" },
  });

  const total = await prisma.task.count({
    where: filters,
  });

  return {
    tasks,
    total,
    page,
    limit,
  };
};

export const getTaskById = async (userId: string, id: string) => {
  const task = await prisma.task.findFirst({
    where: { id, userId },
  });

  if (!task) throw new Error("Task not found");

  return task;
};

export const updateTask = async (userId: string, id: string, data: any) => {
  await getTaskById(userId, id);

  return prisma.task.update({
    where: { id },
    data,
  });
};

export const deleteTask = async (userId: string, id: string) => {
  await getTaskById(userId, id);

  return prisma.task.delete({
    where: { id },
  });
};

export const toggleTask = async (userId: string, id: string) => {
  const task = await getTaskById(userId, id);

  const newStatus = task.status === "pending" ? "completed" : "pending";

  return prisma.task.update({
    where: { id },
    data: { status: newStatus },
  });
};