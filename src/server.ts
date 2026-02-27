import { ApolloServer } from "apollo-server";
import { typeDefs } from "./interface/graphql/typeDefs";
import { resolvers } from "./interface/graphql/resolvers";
import { verifyToken } from "./infrastructure/auth/jwt";
import { seedAdmin } from "./infrastructure/database/seeders/Admin";

async function startServer() {
  try {
    await seedAdmin();

    const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: ({ req }) => {
        const auth = req.headers.authorization || "";
        if (!auth) return {};

        try {
          const token = auth.replace("Bearer ", "");
          const user = verifyToken(token);
          return { user };
        } catch {
          return {};
        }
      }
    });

    const { url } = await server.listen({ port: 4000 });
    console.log(`🚀 Server ready at ${url}`);
  } catch (error) {
    console.error("❌ Server failed to start:", error);
  }
}

startServer();