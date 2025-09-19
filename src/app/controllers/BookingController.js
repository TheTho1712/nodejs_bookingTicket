const Film = require('../models/Film');
const Cinema = require('../models/Cinema');
const Showtime = require('../models/Showtime');
const Room = require('../models/Room');
const FoodCombo = require('../models/Food');
const Booking = require('../models/Booking');
const mongooseUtil = require('../../util/mongoose');


class BookingController {
    async cinema(req, res, next) {
        try {
            const movieId = req.params.id;
            const film = await Film.findById(movieId);
            
            if (!film) {
                req.session.errorMessage = 'Không tìm thấy phim';
                return res.redirect('/');
            }
            
            // Tìm tất cả suất chiếu của phim này
            const showtimes = await Showtime.find({ movieId });
            
            // Lấy danh sách các rạp duy nhất từ các suất chiếu
            const cinemaIds = [...new Set(showtimes.map(showtime => showtime.cinemaId.toString()))]; // lọc ra những phần tử lặp lại của 1 array (1 mảng luôn luôn chứa array là unique)
            const cinemas = await Cinema.find({ _id: { $in: cinemaIds } });
            
            res.render('booking/cinema-list', {
                film: mongooseUtil.mongooseToObject(film),
                cinemas: mongooseUtil.multipleMongooseToObject(cinemas)
            });
        } catch (err) {
            next(err);
        }
    }

    async showtimes(req, res, next) {
        try {
            const { id: movieId, cinemaId } = req.params;
            
            const [film, cinema] = await Promise.all([
                Film.findById(movieId),
                Cinema.findById(cinemaId)
            ]);
            
            if (!film || !cinema) {
                req.session.errorMessage = 'Không tìm thấy thông tin phim hoặc rạp';
                return res.redirect('/');
            }
            
            // Get showtimes for the next 7 days
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            const nextWeek = new Date(today);
            nextWeek.setDate(today.getDate() + 7);
            
            const showtimes = await Showtime.find({
                movieId,
                cinemaId,
                startTime: { $gte: today, $lt: nextWeek }
            }).sort({ startTime: 1 });
            
            // Group showtimes by date
            const showtimesByDate = {};
            
            showtimes.forEach(showtime => {
                const date = new Date(showtime.startTime);
                const dateStr = date.toISOString().split('T')[0];
                
                if (!showtimesByDate[dateStr]) {
                    showtimesByDate[dateStr] = [];
                }
                
                showtimesByDate[dateStr].push(mongooseUtil.mongooseToObject(showtime));
            });
            
            res.render('booking/showtime', {
                film: mongooseUtil.mongooseToObject(film),
                cinema: mongooseUtil.mongooseToObject(cinema),
                showtimesByDate,
                formatTime: (time) => {
                    const date = new Date(time);
                    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
                },
                formatDate: (dateStr) => {
                    const date = new Date(dateStr);
                    return date.toLocaleDateString('vi-VN', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    });
                }
            });
        } catch (err) {
            next(err);
        }
    }
    
    async seats(req, res, next) {
        try {
            const showtimeId = req.params.id;
            
            const showtime = await Showtime.findById(showtimeId);
            if (!showtime) {
                req.session.errorMessage = 'Suất chiếu không tồn tại';
                return res.redirect('/');
            }
            
            const [film, cinema, room] = await Promise.all([
                Film.findById(showtime.movieId),
                Cinema.findById(showtime.cinemaId),
                Room.findById(showtime.roomId)
            ]);
            
            const bookings = await Booking.find({ 
                showtimeId, 
                status: { $ne: 'cancelled' } 
            });
            
            const bookedSeats = bookings.reduce((seats, booking) => {
                return [...seats, ...booking.seats];
            }, []);

             console.log('BookedSeats:', bookedSeats);
            
            res.render('booking/seat-selection', {
                showtime: mongooseUtil.mongooseToObject(showtime),
                film: mongooseUtil.mongooseToObject(film),
                cinema: mongooseUtil.mongooseToObject(cinema),
                room: mongooseUtil.mongooseToObject(room),
                bookedSeats
            });
        } catch (err) {
            next(err);
        }
    }
    
    async selectCombos(req, res, next) {
        try {
            const showtimeId = req.params.id;
            const selectedSeats = req.query.seats ? req.query.seats.split(',') : [];
            
            if (!selectedSeats.length) {
                req.session.errorMessage = 'Vui lòng chọn ghế';
                return res.redirect(`/booking/seats/${showtimeId}`);
            }
            
            const [showtime, combos] = await Promise.all([
                Showtime.findById(showtimeId),
                FoodCombo.find({})
            ]);
            
            if (!showtime) {
                req.session.errorMessage = 'Suất chiếu không tồn tại';
                return res.redirect('/');
            }
            
            const [film, cinema] = await Promise.all([
                Film.findById(showtime.movieId),
                Cinema.findById(showtime.cinemaId)
            ]);
            
            res.render('booking/food-combo', {
                showtime: mongooseUtil.mongooseToObject(showtime),
                film: mongooseUtil.mongooseToObject(film),
                cinema: mongooseUtil.mongooseToObject(cinema),
                combos: mongooseUtil.multipleMongooseToObject(combos),
                selectedSeats,
                ticketPrice: showtime.price * selectedSeats.length
            });
        } catch (err) {
            next(err);
        }
    }
    
    async createBooking(req, res, next) {
        try {
            const { showtimeId, seats, combos, totalPrice } = req.body;
            
            if (!seats || !seats.length) {
                req.session.errorMessage = 'Vui lòng chọn ghế';
                return res.redirect(`/booking/seats/${showtimeId}`);
            }
            
            const existingBookings = await Booking.find({
                showtimeId,
                seats: { $in: seats.split(',') },
                status: { $ne: 'cancelled' }
            });
            
            if (existingBookings.length > 0) {
                req.session.errorMessage = 'Số ghế đã được đặt. Vui lòng chọn ghế khác.';
                return res.redirect(`/booking/seats/${showtimeId}`);
            }
            
            let foodCombos = [];
            if (combos) {
                try {
                    const comboData = JSON.parse(combos);
                    foodCombos = Object.keys(comboData).map(id => ({
                        comboId: id,
                        quantity: comboData[id]
                    })).filter(combo => combo.quantity > 0);
                } catch (e) {
                    console.error('Lỗi khi đặt combo:', e);
                }
            }
            
            const booking = new Booking({
                userId: req.session.user._id,
                showtimeId,
                seats: seats.split(','),
                foodCombos,
                totalPrice: Number(totalPrice),
                status: 'pending'
            });
            
            await booking.save();
            
            req.session.successMessage = 'Đặt vé thành công!';
            res.redirect(`/booking/confirmation/${booking._id}`);
        } catch (err) {
            next(err);
        }
    }
    
    async confirmation(req, res, next) {
        try {
            const bookingId = req.params.id;
            
            const booking = await Booking.findById(bookingId)
                .populate('showtimeId')
                .populate('userId');
            
            if (!booking || booking.userId._id.toString() !== req.session.user._id.toString()) {
                req.session.errorMessage = 'Không tìm thấy thông tin đặt vé';
                return res.redirect('/');
            }
            
            const [film, cinema, room] = await Promise.all([
                Film.findById(booking.showtimeId.movieId),
                Cinema.findById(booking.showtimeId.cinemaId),
                Room.findById(booking.showtimeId.roomId)
            ]);
            
            res.render('booking/booking-conf', {
                booking: mongooseUtil.mongooseToObject(booking),
                film: mongooseUtil.mongooseToObject(film),
                cinema: mongooseUtil.mongooseToObject(cinema),
                room: mongooseUtil.mongooseToObject(room)
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new BookingController();