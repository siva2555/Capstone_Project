import { GraphQLObjectType, GraphQLString, GraphQLSchema } from "graphql";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js"; // ⚠️ include .js

// User Type
const RootQuery = new GraphQLObjectType({
  name: "Query",
  fields: {
    hello: {
      type: GraphQLString,
      resolve() {
        return "Hello GraphQL Working";
      },
    },
  },
});
const UserType = new GraphQLObjectType({
  name: "User",
  fields: {
    id: { type: GraphQLString },
    email: { type: GraphQLString },
  },
});

// Auth Type
const AuthType = new GraphQLObjectType({
  name: "Auth",
  fields: {
    token: { type: GraphQLString },
    user: { type: UserType },
  },
});

// Mutations
const RootMutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    register: {
      type: UserType,
      args: {
        email: { type: GraphQLString },
        password: { type: GraphQLString },
      },
      async resolve(_, { email, password }) {
        const hash = await bcrypt.hash(password, 10);

        return new Promise((resolve, reject) => {
          db.query(
            "INSERT INTO users (email, password) VALUES (?, ?)",
            [email, hash],
            (err, result) => {
              if (err){
                console.error("DB ERROR:", err);
                return reject(err);
              }

              resolve({ id: result.insertId, email });
            },
          );
        });
      },
    },

    login: {
      type: AuthType,
      args: {
        email: { type: GraphQLString },
        password: { type: GraphQLString },
      },
      resolve(_, { email, password }) {
        return new Promise((resolve, reject) => {
          db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, result) => {
              if (err) return reject(err);
              if (result.length === 0) return reject("User not found");

              const user = result[0];

              const valid = await bcrypt.compare(password, user.password);
              if (!valid) return reject("Invalid password");

              const token = jwt.sign({ id: user.id }, "secretkey");

              resolve({
                token,
                user: { id: user.id, email: user.email },
              });
            },
          );
        });
      },
    },
  },
});

// Export schema
export default new GraphQLSchema({
  query: RootQuery, // 👈 ADD THIS LINE
  mutation: RootMutation,
});
