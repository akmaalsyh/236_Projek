const router = require('express').Router();
const controller = require('../controllers/reservasi-controller');
const { isAdmin } = require('../middleware/auth-middleware');

router.post('/reservasi', controller.create);
router.get('/reservasi/user/:id', controller.byUser);

router.get('/reservasi', isAdmin, controller.all);
router.put('/reservasi/:id/approve', isAdmin, controller.approve);
router.put('/reservasi/:id/reject', isAdmin, controller.reject);

module.exports = router;
