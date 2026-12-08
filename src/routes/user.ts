import { Hono } from "hono";
import { users } from "../db/schema";
import { withDb } from "../db/";
import z from "zod";
import { sValidator } from "@hono/standard-validator";

const userRoute = new Hono();

interface User {
  id: string;
  name: string;
  email: string;
  companyId: string;
}

//Validation schemas
const createUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  companyId: z.string().uuid(),
});

const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  companyId: z.string().uuid().optional(),
});

userRoute.post("/", sValidator("json", createUserSchema), async (c) => {
  const body: User = await c.req.json();

  const [newUser] = await withDb((db) =>
    db
      .insert(users)
      .values({
        name: body.name,
        email: body.email,
        companyId: body.companyId,
      })
      .returning(),
  );

  if (!newUser) {
    return c.json({ message: "[test] User creation failed" }, 500);
  }

  return c.json(newUser, 201);
});

userRoute.get("/", async (c) => {
  const usersList = await withDb((db) => db.query.users.findMany());

  if (usersList.length === 0) {
    return c.json({ message: "[test] No users found" }, 404);
  }

  return c.json({ message: "[test] users found", users: usersList }, 200);
});

userRoute.get("/:id", async (c) => {
  const userId = c.req.param("id");
  const user = await withDb((db) =>
    db.query.users.findFirst({
      where: (users, { eq }) => eq(users.id, userId),
    }),
  );
  return c.json({ user }, 200);
});

export default userRoute;
