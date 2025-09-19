const express = require('express');
const router = express.Router();
const adminAuth = require('../app/middlewares/adminAuth');
const upload = require('../app/middlewares/uploadPoster');

const filmsController = require('../app/controllers/FilmsController');

router.get('/trash', adminAuth, filmsController.trash);
router.patch('/:id/restore', adminAuth, filmsController.restoreFilm);
router.delete('/:id/force', adminAuth, filmsController.forceDeleteFilm);
router.delete('/:id', adminAuth, filmsController.softDeleteFilm);
router.put('/:id', upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'backdrop', maxCount: 1 }
]), adminAuth, filmsController.updateFilm);
router.get('/:id/edit', adminAuth, filmsController.editFilm);
router.get('/listFilms', adminAuth, filmsController.showFilms);
router.post('/store', upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'backdrop', maxCount: 1 }
]), filmsController.storeFilm);
router.get('/create', filmsController.createFilm);
router.get('/:id', filmsController.filmDetail);

module.exports = router;
