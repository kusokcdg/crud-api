export type HttpStatus = 200 | 201 | 204 | 400 | 404 | 500;

export interface HttpResponse<T = unknown> {
  status: HttpStatus;
  message: string;
  data?: T;
}
