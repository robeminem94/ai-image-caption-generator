/** An error whose message is safe to show to the user. */
export class ImageAnalysisError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ImageAnalysisError";
    this.status = status;
  }
}
