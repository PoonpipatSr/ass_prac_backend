function formatError(message, status, code) {
  const err = new Error(message);
  err.code = code || null;
  err.statusCode = status;
  return err;
}

export function notFoundError(message = "Not Found") {
  return formatError(message, 404, "NOT_FOUND");
}

export function conflictError(message = "Conflict") {
  return formatError(message, 409, "CONFLICT");
}
