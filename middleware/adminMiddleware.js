const admin = (req, res, next) => {
    if (req.user && (req.user.role === 'admin' || req.user._id === 'admin-id')) {
        next();
    } else {
        return res.status(403).json({ message: 'Not authorized as admin' });
    }
};

module.exports = { admin };
