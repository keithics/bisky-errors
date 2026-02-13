class T {}

const isStringValue = (value: unknown): value is string =>
  typeof value === "string";

const isNumberValue = (value: unknown): value is number =>
  typeof value === "number" && !Number.isNaN(value);

const safeArray = <TItem = unknown>(value: unknown): TItem[] =>
  Array.isArray(value) ? (value as TItem[]) : [];

const safeObject = <TObject extends object = Record<string, unknown>>(
  value: unknown,
): TObject =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as TObject)
    : ({} as TObject);

const isEmptyValue = (value: unknown): boolean => {
  if (value === null || value === undefined || value === false) {
    return true;
  }

  if (isStringValue(value)) {
    return value.length === 0;
  }

  const valueArray = safeArray(value);
  if (valueArray.length > 0 || Array.isArray(value)) {
    return valueArray.length === 0;
  }

  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }

  const valueObject = safeObject(value);
  if (Object.keys(valueObject).length > 0 || valueObject === value) {
    return Object.keys(valueObject).length === 0;
  }

  return false;
};

export const coreAssert = (
  value: unknown,
  error: new (message?: string) => T,
  message = "",
) => {
  if (value === true || isNumberValue(value) || !isEmptyValue(value)) {
    return true;
  }
  throw new error(message);
};

export class CoreError extends Error {
  code: number;
  cause: string | undefined;

  constructor(message?: string) {
    super(message);
    this.code = 500;
  }
}

export class ApiError extends CoreError {
  constructor(message?: string) {
    super(message);
    this.name = "ApiError";
    this.message = message || "An Error Occurred";
    this.code = 500;
    Error.captureStackTrace(this, ApiError);
  }
}

export class ValidationError extends CoreError {
  constructor(message?: string) {
    super(message);
    this.name = "ValidationError";
    this.code = 422;
  }
}

export class NotFoundError extends CoreError {
  constructor(message?: string) {
    super(message);
    this.name = "NotFoundError";
    this.code = 404;
    this.message = "404 Not Found";
    Error.captureStackTrace(this, NotFoundError);
  }
}

export class MaxFileUploadError extends CoreError {
  constructor(message?: string) {
    super(message);
    this.name = "MaxFileUploadError";
    this.code = 413;
    this.message = "Payload Too Large Not Found";
    Error.captureStackTrace(this, MaxFileUploadError);
  }
}

export class AuthError extends CoreError {
  constructor(message?: string) {
    super(message);
    this.name = "AuthError";
    this.code = 401;
    this.message = message || "Unauthorized";
    Error.captureStackTrace(this, AuthError);
  }
}
