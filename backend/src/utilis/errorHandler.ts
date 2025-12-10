import { Response } from 'express';
import { ApiResponse } from '..';

export const sendErrorResponse = (
  res: Response, 
  statusCode: number, 
  message: string
): void => {
  const response: ApiResponse<null> = {
    success: false,
    error: message
  };
  res.status(statusCode).json(response);
};

export const sendSuccessResponse = <T>(
  res: Response, 
  data: T, 
  message?: string,
  count?: number
): void => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    message,
    count
  };
  res.json(response);
};