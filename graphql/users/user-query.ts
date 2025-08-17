import db from "@/database/db";
import { builder } from "../builder";

builder.queryType({
  fields: (t) => ({
    user: t.drizzleField({
      type: 'users',
      args: {
        id: t.arg.id({ required: true }),
      },
      resolve: (query, root, args) =>
        db.query.users.findFirst(
          query({
            where: {
              id: Number.parseInt(args.id, 10),
            },
          }),
        ),
    }),
    users: t.drizzleField({
      type: ['users'],
      resolve: (query) => db.query.users.findMany(query()),
    }),
  }),
});