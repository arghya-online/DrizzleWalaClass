import { z } from "zod";

export const signupPayloadModel = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export const signinPayLoadModel = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
