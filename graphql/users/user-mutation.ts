import { builder } from "../builder";
import db from "@/database/db";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";


builder.mutationType({
  fields: (t) => ({
    createUser: t.drizzleFieldWithInput({
      type: 'users',
      input: {
        name: t.input.string({ required: true }),
        email: t.input.string({ required: true }),
        password: t.input.string({required: true})
      },
      resolve: async (query, root, args) => {
        const hashedPassword = await bcrypt.hash(args.input.password, 10)
        const [data] = await db.insert(users).values({
          name: args.input.name,
          email: args.input.email,
          password: hashedPassword,
        }).returning()
        return data
      }
    }),
    updateUser: t.drizzleFieldWithInput({
      type: 'users',
      input: {
        id: t.input.id({ required: true }),
        name: t.input.string(),
        email: t.input.string(),
        password: t.input.string()
      },
      resolve: async (query, root, args) => {
        const [data] = await db.update(users).set({
          name: args.input.name ?? undefined,
          email: args.input.email ?? undefined,
          password: args.input.password ? await bcrypt.hash(args.input.password, 10) : undefined,
        }).where(
          eq(users.id, Number.parseInt(args.input.id, 10))
        ).returning()
        return data
      }
    }),
  }),
});
