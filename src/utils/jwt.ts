import jwt from "jsonwebtoken";
import { env } from "./env";

export const signToken = (payload: object) => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
};