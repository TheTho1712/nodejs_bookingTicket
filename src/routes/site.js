const express = require('express');
const router = express.Router();

const SiteController = require('../app/controllers/SiteController');

router.post('/register', SiteController.postRegister);
router.get('/register', SiteController.register);
router.get('/logout', SiteController.logout);
router.post('/login', SiteController.postLogin);
router.get('/login', SiteController.login);

module.exports = router;