import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/users.mjs';


const getUsersHandler = async (req, res) => {
    const users = await User.find();
    res.render('pug/users', { title: 'Users', users });
};


const postUsersHandler = (req, res) => {
    res.status(201).send('Post users route');
};

const getUserByIdHandler = async (req, res) => {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
        return res.status(404).send('User not found');
    }

    res.render('pug/user-details', {
        title: 'User details',
        user
    });
};

const putUserByIdHandler = (req, res) => {
    res.status(200).send(`Put user by Id route: ${req.params.userId}`);
};


const deleteUserByIdHandler = (req, res) => {
    const { userId } = req.params;
    if (userId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }
    res.status(204).send();
};

const signUp = async (req, res) => {
    const { email, password, name, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ error: 'Email already exists' });
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email,
        phone,
        password: hash,
    });

    return res.status(201).json({ data: newUser });
};


const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      {
          id: user._id,
          role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000
    });

    return res.status(200).json({ data: user });
};



export {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler,
    signUp,
    login,
};