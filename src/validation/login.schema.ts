import { z } from "zod";

// this is for demo purpose add your own custom schema
export const loginSchema = z.object({
  email: z.string("Email is required.").email("Please enter a valid email address."),
  password: z.string("Password is required.").min(8, "Password must be at least 8 characters long."),
});