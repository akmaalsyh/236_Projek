const db = require('../config/db');

exports.create = (d,cb)=>{
  db.query('INSERT INTO ruangan SET ?',d,cb);
};
exports.update = (id,d,cb)=>{
  db.query('UPDATE ruangan SET ? WHERE id=?',[d,id],cb);
};
exports.delete = (id,cb)=>{
  db.query('DELETE FROM ruangan WHERE id=?',[id],cb);
};
