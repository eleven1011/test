import { Hono } from "hono";
import userRoute from "./routes/user.ts";
import companyRoute from "./routes/company.ts";
import { logger } from "hono/logger";

const app = new Hono();

//global middleware
app.use("*", logger());

app.get("/", (c) => {
  return c.json({
    message: "Hello",
    routes: {
      health: "Get /health",
      users: ["POST /users", "GET /users", "GET /users/:id"],
      companies: ["POST /companies", "GET /companies", "GET /companies/:id"],
    },
  });
});

app.get("/health", (c) => {
  return c.json({ message: "ok" }, 200);
});

//route group
app.route("/users", userRoute);
app.route("/companies", companyRoute);

export default app;
