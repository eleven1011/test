import { Hono } from "hono";
import { companies } from "../db/schema";
import { withDb } from "../db/";
import z from "zod";
import { sValidator } from "@hono/standard-validator";

const companyRoute = new Hono();

interface Company {
  id: string;
  name: string;
  address: string;
}

//Validation schemas
const createCompanySchema = z.object({
  name: z.string().min(1).max(100),
  address: z.string().min(1).max(200),
});

const updateCompanySchema = z.object({
  name: z.string().min(1).max(100).optional(),
  address: z.string().min(1).max(200).optional(),
});

companyRoute.post("/", sValidator("json", createCompanySchema), async (c) => {
  const body: Company = await c.req.json();

  const [company] = await withDb((db) =>
    db
      .insert(companies)
      .values({
        id: body.id,
        name: body.name,
        address: body.address,
      })
      .returning(),
  );

  if (!company) {
    return c.json({ message: "[test] Company creation failed" }, 500);
  }

  return c.json({ company }, 201);
});

companyRoute.get("/", async (c) => {
  const companiesList = await withDb((db) => db.query.companies.findMany());

  if (companiesList.length === 0) {
    return c.json({ message: "[test] No companies found" }, 404);
  }

  return c.json(
    { message: "[test] companies found", companies: companiesList },
    200,
  );
});

companyRoute.get("/:id", async (c) => {
  const companyId = c.req.param("id");
  const company = await withDb((db) =>
    db.query.companies.findFirst({
      where: (companies, { eq }) => eq(companies.id, companyId),
    }),
  );
  return c.json({ company }, 200);
});

export default companyRoute;
