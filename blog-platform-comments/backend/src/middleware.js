import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please log in to continue.' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please log in again.' });
  }
}

export function validateText(value, field, max) {
  if (typeof value !== 'string' || !value.trim()) return `${field} is required.`;
  if (value.trim().length > max) return `${field} must be ${max} characters or fewer.`;
  return null;
}
