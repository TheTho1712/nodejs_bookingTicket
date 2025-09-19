const User = require('../models/User');
const mongoose = require('../../util/mongoose');
const bcrypt = require('bcrypt');

class SiteController {
    // get '/login'
    login(req, res) {
        res.render('login');
    }
    
    //post '/login'
    async postLogin(req, res) {
    const { email, password } = req.body;

        try {
            const user = await User.findOne({ email });

            if (!user) {
                req.session.errorMessage = 'Sai email hoặc mật khẩu';
                return res.redirect('/login');
            }

            // Use bcrypt to compare the hashed password
            const isPasswordValid = await bcrypt.compare(password, user.password);
            
            if (!isPasswordValid) {
                req.session.errorMessage = 'Sai email hoặc mật khẩu';
                return res.redirect('/login');
            }

            req.session.user = {
                _id: user._id,
                username: user.username,
                email: user.email,
                avatar: user.avatar,
                role: user.role,
            };

            req.session.successMessage = 'Đăng nhập thành công!';
            res.redirect('/');
        } catch (err) {
            console.error(err);
            req.session.errorMessage = 'Có lỗi xảy ra';
            res.redirect('/login');
        }
    }

    // get '/logout'
    async logout(req, res) {
        try {
            req.session.destroy(err => {
                if (err) {
                    console.error(err);
                    return res.redirect('/');
                }
                res.clearCookie('connect.sid');
                res.redirect('/');
            });
        } catch (err) {
            console.error(err);
            res.redirect('/');
        }
    }

    // get '/register'
    async register(req, res) {
        res.render('register');
    }
    // post '/register'
    async postRegister(req, res) {
        const { fullname, username, email, password, confirmPassword, phone, birthdate, gender } = req.body;

        try {

            if (password !== confirmPassword) {
                req.session.errorMessage = 'Mật khẩu xác nhận không khớp';
                return res.redirect('/register');
            }

            // Kiểm tra xem username đã tồn tại chưa
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                req.session.errorMessage = 'Email đã tồn tại';
                return res.redirect('/register');
            }

            // Mã hoá mật khẩu
            const hashedPassword = await bcrypt.hash(password, 10);

            // Tạo user mới và lưu vào MongoDB
            const user = new User({
                fullname,
                username,
                email,
                password: hashedPassword,
                phone: phone || undefined,
                birthdate: birthdate || undefined,
                gender: gender || undefined
            });

            await user.save(); // => Lưu vào MongoDB

            req.session.successMessage = 'Đăng ký thành công!';
            res.redirect('/login');
        } catch (error) {
            console.error(error);
            req.session.errorMessage = 'Đăng ký thất bại. Vui lòng thử lại.';
            res.redirect('/register');
        }
    }
}

module.exports = new SiteController();