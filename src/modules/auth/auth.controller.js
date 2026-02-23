const authService = require('./auth.service');

class AuthController {

  async register(req, res, next) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({ status: "success", data: user });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      res.status(200).json({ status: "success", data: result });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
