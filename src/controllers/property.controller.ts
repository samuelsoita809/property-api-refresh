import { db } from "../db";
import { properties } from "../db/schema";
import { propertySchema } from "../validators/property.validator";
import { eq } from "drizzle-orm";

export const getProperties = async (_req, res) => {
  const result = await db.select().from(properties);
  res.json(result);
};

export const createProperty = async (req, res) => {
  const parsed = propertySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);

  const result = await db.insert(properties).values(parsed.data);
  res.json({ message: "Property created", result });
};

export const updateProperty = async (req, res) => {
  const id = Number(req.params.id);

  const parsed = propertySchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);

  const result = await db
    .update(properties)
    .set(parsed.data)
    .where(eq(properties.id, id));

  res.json({ message: "Property updated", result });
};

export const deleteProperty = async (req, res) => {
  const id = Number(req.params.id);

  const result = await db
    .delete(properties)
    .where(eq(properties.id, id));

  res.json({ message: "Property deleted", result });
};
