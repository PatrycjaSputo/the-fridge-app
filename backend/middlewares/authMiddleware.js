import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  // get token from request
  const token = req.header('Authorization');

  if (!token) {
    return res.status(401).json({ message: 'Brak tokenu. Odmowa dostępu.' });
  }

  try {
    // cut Bearer from token
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_PRIVATE_KEY);
    
    // add user id to request
    req.userId = decoded.userId; 
    next();
  } catch (error) {
    res.status(401).json({ message: 'Nieprawidłowy token.' });
  }
};

export default authMiddleware;