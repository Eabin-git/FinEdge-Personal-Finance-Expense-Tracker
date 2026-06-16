const router = require('express').Router();
const usercontroller = require('../controllers/userController');
const auth = require('../middleware/auth');
const validator = require('../middleware/validator');

router.post('/users', validator.validateUserRegistration, usercontroller.register);
router.post('/login', validator.validateLoginPayload, usercontroller.login);
router.get('/users', auth.authenticate, usercontroller.getAllUsers);
router.get('/users/me', auth.authenticate, usercontroller.getProfile);
router.get('/users/:id', auth.authenticate, usercontroller.getuserprofile);

module.exports = router;