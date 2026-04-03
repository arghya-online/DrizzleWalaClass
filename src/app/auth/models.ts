import { z } from "zod";

export const signupPayloadModel = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2).nullable(),
  email: z.string().email(),
  password: z.string().min(6),
});
