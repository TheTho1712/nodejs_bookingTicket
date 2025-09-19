function adminAuth(req, res, next) {
  // console.log('Session user:', req.session.user);
  if (req.session && req.session.user && req.session.user.role === 'admin' || req.session.user.role === 'moderator') {
    return next();
  }
  req.session.errorMessage = 'Bạn không có quyền truy cập vào trang này.';
  res.redirect('/');
}

module.exports = adminAuth;