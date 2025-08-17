import { builder } from "../builder";

builder.drizzleObject("users", {
  name: "User",
  fields: (t) => ({
    id: t.exposeInt("id"),
    name: t.exposeString("name"),
    email: t.exposeString("email"),
    createdAt: t.expose("createdAt", { type: "Datetime" }),
    updatedAt: t.expose("updatedAt", { type: "Datetime" }),
  }),
});