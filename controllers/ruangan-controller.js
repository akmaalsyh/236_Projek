const Ruangan = require('../models/ruangan-model');

exports.create = (req, res) => {
  Ruangan.create(req.body, () =>
    res.json({ message: 'Ruangan ditambahkan' })
  );
};

exports.update = (req, res) => {
  Ruangan.update(req.params.id, req.body, () =>
    res.json({ message: 'Ruangan diperbarui' })
  );
};

exports.delete = (req, res) => {
  Ruangan.delete(req.params.id, () =>
    res.json({ message: 'Ruangan dihapus' })
  );
};
