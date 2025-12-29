const router = require('express').Router();
const controller = require('../controllers/ruangan-controller');
const { isAdmin } = require('../middleware/auth-middleware');

router.post('/ruangan', isAdmin, controller.create);
router.put('/ruangan/:id', isAdmin, controller.update);
router.delete('/ruangan/:id', isAdmin, controller.delete);

module.exports = router;
