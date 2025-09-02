import type { User } from "@controlhub/db/client";
import type { Context } from "elysia";

export interface AuthContext extends Context {
  user: User;
}
