const Reservasi = require('../models/reservasi-model');

exports.create = (req, res) => {
  Reservasi.create(req.body, () =>
    res.json({ message: 'Reservasi berhasil dibuat' })
  );
};

exports.byUser = (req, res) => {
  Reservasi.byUser(req.params.id, (err, data) =>
    res.json(data)
  );
};

exports.all = (req, res) => {
  Reservasi.all((err, data) =>
    res.json(data)
  );
};

exports.approve = (req, res) => {
  Reservasi.update(req.params.id, 'approved', () =>
    res.json({ message: 'Reservasi disetujui' })
  );
};

exports.reject = (req, res) => {
  Reservasi.update(req.params.id, 'rejected', () =>
    res.json({ message: 'Reservasi ditolak' })
  );
};
