import { z } from "zod";

export const addEmployeeSchema = z.object({
  id: z.coerce
    .number({
      required_error: "Employee ID is required",
      invalid_type_error: "Employee ID is required",
    })
    .min(1, "Employee ID is required"),

  firstName: z
    .string()
    .trim()
    .min(1, "First name is required"),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email"),

  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export const updateEmployeeSchema = z.object({
  id: z.coerce.number(),

  firstName: z
    .string()
    .trim()
    .min(1, "First name is required"),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email"),

  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits"),

  password: z
  .string()
  .trim()
  .optional()
  .or(z.literal(""))
  .refine(
    (value) => !value || value.length >= 6,
    {
      message: "Password must be at least 6 characters",
    }
  ),
});