import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // simple auth
    // TODO add express validatior
    if (!email || !password) {
      return res.status(400).json({ message: 'Email i hasło są wymagane!' });
    }

    // check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Użytkownik o tym emailu już istnieje.' });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create new user
    const newUser = new User({
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: 'Konto zostało pomyślnie utworzone!' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Błąd serwera podczas rejestracji.' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check id user with this email exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Nieprawidłowy email lub hasło.' });
    }

    // verify password using bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Nieprawidłowy email lub hasło.' });
    }

    // generate JWT token (1 day)
    const token = jwt.sign(
      { userId: user._id }, // pack user ID
      process.env.JWT_PRIVATE_KEY, // sign with private key
      { expiresIn: '1d' }
    );

    // send token to frontend
    res.status(200).json({ 
      message: 'Zalogowano pomyślnie!',
      token: token 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Błąd serwera podczas logowania.' });
  }
};