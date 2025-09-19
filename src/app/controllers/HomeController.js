
const Film = require('../models/Film');
const mongoose = require('../../util/mongoose');

class HomeController {
    // Hiển thị tất cả phim
    async show(req, res, next) {
        try {
            const status = req.query.status || 'Now Showing';
            const films = await Film.find({ status }).sort({ createdAt: -1 });

            const sliderFilms = await Film.find({ status: 'Now Showing' })
                .sort({ createdAt: -1 })
                .limit(5);
            
            res.render('home', {
                films: mongoose.multipleMongooseToObject(films),
                sliderFilms: mongoose.multipleMongooseToObject(sliderFilms),
                activeTab: status,
            });
        } catch (err) {
            next(err);
        }
    }    
}

module.exports = new HomeController();