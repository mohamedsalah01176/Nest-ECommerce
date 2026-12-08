
export class ResponseUtil {
  static success<T>(
    message: string,
    data?: T,
  ) {
    return {
      success: true,
      message,
      data,
    };
  }
}
