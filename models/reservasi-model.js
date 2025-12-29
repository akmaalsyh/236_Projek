const db = require('../config/db');

exports.create = (d,cb)=>{
  db.query(
    'INSERT INTO reservasi (user_id,ruangan_id,tanggal) VALUES (?,?,?)',
    [d.user_id,d.ruangan_id,d.tanggal], cb
  );
};

exports.byUser = (id,cb)=>{
  db.query('SELECT * FROM reservasi WHERE user_id=?',[id],cb);
};

exports.all = cb=>{
  db.query('SELECT * FROM reservasi',cb);
};

exports.update = (id,status,cb)=>{
  db.query('UPDATE reservasi SET status=? WHERE id=?',[status,id],cb);
};
