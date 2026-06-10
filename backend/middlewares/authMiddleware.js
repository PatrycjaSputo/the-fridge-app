const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // get token from request
  const token = req.header('Authorization');

  if (!token) {
    return res.status(401).json({ message: 'Brak tokenu. Odmowa dostępu.' });
  }

  try {
    // cut Bearer from token
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    
    // add user id to request
    req.userId = decoded.userId; 
    next();
  } catch (error) {
    res.status(401).json({ message: 'Nieprawidłowy token.' });
  }
};