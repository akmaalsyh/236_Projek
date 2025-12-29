const User = require('../models/user-model');

exports.login = (req, res) => {
  User.login(req.body, (err, result) => {
    if (err || result.length === 0)
      return res.status(401).json({ message: 'Login gagal' });

    res.json(result[0]);
  });
};
