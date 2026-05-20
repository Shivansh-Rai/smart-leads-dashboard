import jwt, { Secret } from 'jsonwebtoken';
import { Types } from 'mongoose';

export const generateToken = (id: Types.ObjectId | string): string => {
  const secret = process.env.JWT_SECRET as Secret;
  if (!secret) {
    throw new Error('JWT_SECRET must be defined');
  }

  return jwt.sign(
    { id },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '30d' } as any
  );
};
