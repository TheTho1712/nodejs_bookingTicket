const User = require('../models/User');
const Booking = require('../models/Booking');
const mongooseUtil = require('../../util/mongoose');

class ProfileController {
    async profile(req, res) {
        try {
            if (!req.session.user) {
                return res.redirect('/login');
            }

            const user = await User.findById(req.session.user._id);
            if (!user) {
                return res.redirect('/login');
            }

            const bookings = await Booking.find({ userId: req.session.user._id })
                .populate({
                    path: 'showtimeId',
                    populate: [
                        { path: 'movieId' },
                        { path: 'cinemaId' },
                        { path: 'roomId' }
                    ]
                })
                .sort({ createdAt: -1 });

            res.render('profile', {
                user,
                currentUser: req.session.user,
                bookings: mongooseUtil.multipleMongooseToObject(bookings),
            });
        } catch (error) {
            console.error(error);
            res.redirect('/');
        }
    }

    async updateProfile(req, res) {
        try {
            if (!req.session.user) {
                return res.redirect('/login');
            }

            const { fullname, password, birthdate, email, phone, gender } = req.body;
            
            const updatedUser = await User.findByIdAndUpdate(
                req.session.user._id,
                { 
                    fullname,
                    password,
                    birthdate,
                    email,
                    phone,
                    gender
                },
                { new: true } 
            );

            req.session.user = {
                _id: updatedUser._id,
                username: updatedUser.username,
                fullname: updatedUser.fullname,
                password: updatedUser.password,
                email: updatedUser.email,
                avatar: updatedUser.avatar,
                role: updatedUser.role
            };

            req.session.successMessage = 'Thông tin cá nhân đã được cập nhật!';
            res.redirect('/profile/me');
        } catch (error) {
            console.error(error);
            req.session.errorMessage = 'Có lỗi xảy ra khi cập nhật thông tin.';
            res.redirect('/profile/me');
        }
    }

    async deleteBooking(req, res) {
        try {
            const bookingId = req.params.id;
            const userId = req.session.user._id;
            
            const result = await Booking.deleteOne({
            _id: bookingId,
            userId: userId
            });
            
            if (result.deletedCount === 1) {
            req.session.successMessage = 'Đã hủy vé thành công!';
            } else {
            req.session.errorMessage = 'Không tìm thấy vé hoặc bạn không có quyền hủy!';
            }
            
            res.redirect('/profile/me#history');
        } catch (error) {
            req.session.errorMessage = 'Đã xảy ra lỗi khi hủy vé!';
            console.error(error);
            res.redirect('/profile/me#history');
        }
    }
}

module.exports = new ProfileController();