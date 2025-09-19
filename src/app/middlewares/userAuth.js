function userAuth(req, res, next) {
    if (!req.session.user) {
        req.session.errorMessage = 'Vui lòng đăng nhập để tiếp tục!!!';
        return res.redirect('/login');
    }
    next();
}

module.exports = userAuth;