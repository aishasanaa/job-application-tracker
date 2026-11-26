import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';

const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(401, 'Not authorized, token missing');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required');
  }

  const token = authHeader.split(' ')[1];
  const decoded = jwt.verify(token, secret);

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError(401, 'Not authorized, user not found');
  }

  req.user = user;
  next();
});

export default protect;
