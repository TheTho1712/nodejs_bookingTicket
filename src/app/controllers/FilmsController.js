const Film = require('../models/Film');
const mongoose = require('../../util/mongoose');
const fs = require('fs');
const path = require('path');

class FilmsController {
    async filmDetail(req, res, next) {
        try {
            const film = await Film.findById(req.params.id);
            const films = await Film.find({ status: 'Now Showing'})
                .sort({ createdAt: -1 })
                .limit(4);
            res.render('film-detail', { film, films });
        } catch (err) {
            next(err);
        }
    }

    createFilm(req, res) {
        res.render('crud/add-film');
    }

    async storeFilm(req, res, next) {
        try {
            const formData = req.body;

            // Nếu có upload file
            if (req.files) {
                if (req.files.poster) {
                    formData.poster = '/uploads/posters/' + req.files.poster[0].filename;
                }
                if (req.files.backdrop) {
                    formData.backdrop = '/uploads/posters/' + req.files.backdrop[0].filename;
                }
            }

            if(formData.genre) {
                formData.genre = formData.genre.split(',').map(genre => genre.trim());
            }

            if (formData.director) {
                formData.director = formData.director.split(',').map(director => director.trim());
            }

            if (formData.cast) {
                formData.cast = formData.cast.split(',').map(actor => actor.trim());
            }

            if (formData.trailer && formData.trailer.includes('watch?v=')) {
                formData.trailer = formData.trailer.replace('watch?v=', 'embed/');
            }

            const film = new Film(formData);
            await film.save();

            req.session.successMessage = 'Thêm phim thành công!';

            res.redirect('/');
        } catch (err) {
            next(err);
        }
    }

    async showFilms(req, res, next) {
        try {
            const status = req.query.status;
            let query = { deleted: false };
            let activeTab = 'all';
            
            if (status && status !== 'all') {
                query.status = status;
                activeTab = status;
            }
            
            const films = await Film.find(query).sort({ createdAt: -1 });
            
            res.render('crud/store-film', { 
                films: mongoose.multipleMongooseToObject(films),
                activeTab: activeTab
            });
        } catch (err) {
            next(err);
        }
    }
    
    editFilm(req, res) {
        Film.findById(req.params.id)
            .then(film => {
                res.render('crud/edit-film', { film: mongoose.mongooseToObject(film) });
            })
            .catch(err => {
                res.status(500).send(err.message);
            });
    }

    async updateFilm(req, res, next) {
        try {
            const oldFilm = await Film.findById(req.params.id);
            if(!oldFilm) {
                req.session.errorMessage = 'Phim không tồn tại!';
                return res.redirect('/films/listFilms');
            }
            const formData = req.body;

            // if (req.file) {
            //     formData.poster = '/uploads/posters/' + req.file.filename;
            // }

            if (req.files) {
                if (req.files.poster) {
                    formData.poster = '/uploads/posters/' + req.files.poster[0].filename;

                    if (oldFilm.poster) {
                        const oldPosterPath = path.join(__dirname, '../../public', oldFilm.poster);
                        if (fs.existsSync(oldPosterPath)) {
                            fs.unlinkSync(oldPosterPath);
                        }
                    }
                }
                if (req.files.backdrop) {
                    formData.backdrop = '/uploads/posters/' + req.files.backdrop[0].filename;

                    if (oldFilm.poster) {
                        const oldPosterPath = path.join(__dirname, '../../public', oldFilm.poster);
                        if (fs.existsSync(oldPosterPath)) {
                            fs.unlinkSync(oldPosterPath);
                        }
                    }
                }
            }

            if (formData.genre) {
                formData.genre = formData.genre.split(',').map(genre => genre.trim());
            }

            if (formData.director) {
                formData.director = formData.director.split(',').map(director => director.trim());
            }

            if (formData.cast) {
                formData.cast = formData.cast.split(',').map(actor => actor.trim());
            }

            await Film.findByIdAndUpdate(req.params.id, formData);
            req.session.successMessage = 'Cập nhật thành công!';
            res.redirect('/films/listFilms');
        } catch (err) {
            next(err);
        }
    }

    async softDeleteFilm(req, res, next) {
        try {
            await Film.findByIdAndUpdate(req.params.id, {
                deleted: true,
                deletedAt: new Date()
            });
            
            req.session.successMessage = 'Phim đã được đưa vào thùng rác!';
            res.redirect('/films/listFilms');
        } catch (err) {
            next(err);
        }
    }

    // Restore a soft-deleted film
    async restoreFilm(req, res, next) {
        try {
            await Film.findByIdAndUpdate(req.params.id, {
                deleted: false,
                deletedAt: null
            });
            
            req.session.successMessage = 'Phim đã được khôi phục!';
            res.redirect('/films/trash');
        } catch (err) {
            next(err);
        }
    }

    // Permanently delete the film and its files
    async forceDeleteFilm(req, res, next) {
        try {
            const film = await Film.findById(req.params.id);
            
            if (film) {
                // Delete poster file if exists
                if (film.poster) {
                    const posterPath = path.join(__dirname, '../../public', film.poster);
                    if (fs.existsSync(posterPath)) {
                        fs.unlinkSync(posterPath);
                    }
                }
                
                // Delete backdrop file if exists
                if (film.backdrop) {
                    const backdropPath = path.join(__dirname, '../../public', film.backdrop);
                    if (fs.existsSync(backdropPath)) {
                        fs.unlinkSync(backdropPath);
                    }
                }
                
                // Delete from database
                await Film.findByIdAndDelete(req.params.id);
            }
            
            req.session.successMessage = 'Phim đã được xóa vĩnh viễn!';
            res.redirect('/films/trash');
        } catch (err) {
            next(err);
        }
    }

    async trash(req, res, next) {
        try {
            const films = await Film.find({ deleted: true }).sort({ createdAt: -1 });
            res.render('crud/trash-film', { 
                films: mongoose.multipleMongooseToObject(films)
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new FilmsController();