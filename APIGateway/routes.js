const httpProxy = require('express-http-proxy');

const userServiceProxy = httpProxy(process.env.USER_SERVICE_URL);
const productServiceProxy = httpProxy(process.env.PRODUCT_SERVICE_URL);
const orderServiceProxy = httpProxy(process.env.ORDER_SERVICE_URL);

class Routes {
  constructor(app) {
    this.app = app;
  }

  appRoutes() {
    this.app.get('/getUserDetails/:userId', userServiceProxy);
    this.app.post('/register', userServiceProxy);
    this.app.post('/login', userServiceProxy);
    this.app.get('/product/:productId', productServiceProxy);
    this.app.get('/product', productServiceProxy);
    this.app.post('/order', orderServiceProxy);
    this.app.get('/order', orderServiceProxy);
  }

  routesConfig() {
    this.appRoutes();
  }
}

module.exports = Routes;
