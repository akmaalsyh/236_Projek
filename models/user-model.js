const db = require('../config/db');

exports.login = (data,cb)=>{
  db.query(
    'SELECT * FROM users WHERE email=? AND password=?',
    [data.email,data.password],
    cb
  );
};
