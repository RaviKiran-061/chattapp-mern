import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) => {
    const token = jwt.sign(
        { userId }, 
        process.env.JWT_SECRET, 
        { expiresIn: '7d' }
    );

    // making cookie after jwt token
    res.cookie('personalToken', token, {
        httOnly: true, // protects against xxs attacks, cross-site scripting attacks
        maxAge: 7 * 24 * 60 * 60 * 100, // 7 days in milliseconds
        sameSite: 'strict', // CSRF protection
        secure: process.env.NODE_ENV !== 'development',
    });

    return token;
};