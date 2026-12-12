import { AppError } from "../errors/AppError.js";

export function categoryValidationMiddleware(req, res, next) {
  const userInputs = req.body ?? {};

  // Request body validation
  if (
    typeof userInputs !== "object" ||
    Array.isArray(userInputs)
  ) {
    throw new AppError("Request body must be a valid object", 400);
  }

  // Name validation

  if (!Object.hasOwn(userInputs, "name")) {
    throw new AppError("Name is missing, please input the category name", 400);
  }

  if (typeof userInputs.name !== "string") {
    throw new AppError("Name must be a string", 400);
  }

  if (userInputs.name.trim() === "") {
    throw new AppError("Name cannot be empty", 400);
  }

  // Color validation

  if (Object.hasOwn(userInputs, "color")) {
    if (typeof userInputs.color !== "string") {
      throw new AppError("Color must be a string", 400);
    }

    if (!/^#([0-9A-Fa-f]{6})$/.test(userInputs.color)) {
      throw new AppError("Color must be a valid HEX color", 400);
    }
  }

  // Protected properties validation

  if (
    Object.hasOwn(userInputs, "id") ||
    Object.hasOwn(userInputs, "createdAt")
  ) {
    throw new AppError("ID and createdAt cannot be modified", 400);
  }

  

  next();
}