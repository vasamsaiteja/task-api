import Fastify from "fastify";

type task = {
  id: number;
  title: string;
  done: boolean;
};

const tasks: task[] = [
  { id: 1, title: "implementing task api", done: false },
  { id: 2, title: "intial setup of project", done: true },
];

const app = Fastify({ logger: true });
app.get("/health", async () => {
  return { status: "okay" };
});

app.get("/tasks", async () => {
  return tasks;
});

app.post("/tasks", async (request, reply) => {
  const { title } = request.body as { title: string };
  if (!title || title.trim() === "") {
    return reply.code(400).send({ error: "Title is required" });
  }
  const task: task = {
    id: tasks.length + 1,
    title,
    done: false,
  };

  tasks.push(task);
  return reply.code(201).send(task);
});

app.get("/tasks/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return reply.code(404).send({ error: "Task not found" });
  }
  return task;
});

app.patch("/tasks/:id", async (request, reply) => {
  const { id } = request.params as { id: string };

  const { title, done } = request.body as { title?: string; done?: boolean };

  const task = tasks.find((task) => task.id === Number(id));
  if (!task) {
    return reply.code(404).send({ error: "Task not found" });
  }
  if (title !== undefined) {
    task.title = title;
  }
  if (done !== undefined) {
    task.done = done;
  }
  return task;
});

app.delete("/tasks/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const index = tasks.findIndex((task) => task.id === Number(id));

  if (index === -1) {
    return reply.code(404).send({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  return reply.code(204).send();
});

await app.listen({ port: 3000 });
