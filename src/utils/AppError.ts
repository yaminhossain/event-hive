export type ErrorFields = { field: string; message: string };

class AppError extends Error {
  statusCode: number;
  errors?: ErrorFields[];

  constructor(message: string, statusCode: number, errors?: ErrorFields[]) {
    super(message);
    this.statusCode = statusCode;
    if (errors) {
      this.errors = errors;
    }
  }
}

export default AppError;
