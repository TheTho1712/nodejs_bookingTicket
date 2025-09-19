const homeRouter = require('./home');
const filmRouter = require('./films');
const siteRouter = require('./site');
const profileRouter = require('./profile');
const bookingRouter = require('./booking');
const userAuth = require('../app/middlewares/userAuth');

function route(app) {
    app.use('/booking',userAuth, bookingRouter);
    app.use('/profile',userAuth, profileRouter);
    app.use('/films', filmRouter);
    app.use('/', siteRouter);
    app.use('/', homeRouter);
}

module.exports = route;
