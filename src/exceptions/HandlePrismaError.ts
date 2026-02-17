import { Prisma } from "../../generated/prisma";
import { ApiException, ValidationException } from "./index";
import { HttpStatus } from "../constants";

export function handlePrismaError(err: any): never {
  console.log("Handling prisma error:", err);
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2002":
        throw new ApiException(
          HttpStatus.BAD_REQUEST,
          "Database validation error",
          [
            {
              origin: "prisma",
              code: "unique_constraint",
              path: (err.meta?.target as string[]) || [],
              message: `Duplicate value for field(s): ${(
                err.meta?.target as string[]
              )?.join(", ")}`,
            },
          ]
        );

      case "P2003":
        throw new ApiException(
          HttpStatus.BAD_REQUEST,
          "Database validation error",
          [
            {
              origin: "prisma",
              code: `Invalid reference: ${err.meta?.field_name}`,
              path: (err.meta?.target as string[]) || [],
              message: `Duplicate value for field(s): ${(
                err.meta?.target as string[]
              )?.join(", ")}`,
            },
          ]
        );

      case "P2025":
        throw new ApiException(HttpStatus.NOT_FOUND, "Record not found", [
          {
            origin: "prisma",
            code: "record_not_found",
            path: [],
            message: "Record not found",
          },
        ]);

      default:
        throw new ApiException(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "Unexpected database error",
          [
            {
              origin: "prisma",
              code: "unknown",
              path: [],
              message: (err as Error).message,
            },
          ]
        );
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    throw new ValidationException(
      HttpStatus.BAD_REQUEST,
      "Invalid data provided",
      [
        {
          origin: "prisma",
          code: "validation_error",
          path: [],
          message: err.message,
        },
      ]
    );
  }

  throw new ApiException(
    HttpStatus.INTERNAL_SERVER_ERROR,
    "Unexpected database error",
    [
      {
        origin: "prisma",
        code: "unknown",
        path: [],
        message: (err as Error).message,
      },
    ]
  );
}
