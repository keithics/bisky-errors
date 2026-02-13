export declare const coreAssert: (
  value: unknown,
  error: new (message?: string) => unknown,
  message?: string,
) => true;

export declare class CoreError extends Error {
  code: number;
  cause: string | undefined;
  constructor(message?: string);
}

export declare class ApiError extends CoreError {
  constructor(message?: string);
}

export declare class ValidationError extends CoreError {
  constructor(message?: string);
}

export declare class NotFoundError extends CoreError {
  constructor(message?: string);
}

export declare class MaxFileUploadError extends CoreError {
  constructor(message?: string);
}

export declare class AuthError extends CoreError {
  constructor(message?: string);
}
