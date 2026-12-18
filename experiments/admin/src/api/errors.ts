/** An error the API answers with: an HTTP status, a message, and for bad fields field -> message. */
export class ApiError extends Error {
  constructor(public status: number, message: string, public errors?: Record<string, string>) {
    super(message);
  }
}
