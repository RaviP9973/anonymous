import { z } from "zod";

export const userNameValidations = z
  .string()
  .min(2, "Username must be at least 2 characters long")
  .max(100, "Username must be at most 100 characters long")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username must only contain letters, numbers, and underscores"
  )
  .trim();

export const signupSchema = z.object({
  username: userNameValidations,
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long" }),
  
});