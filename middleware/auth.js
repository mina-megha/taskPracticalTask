let helper = require("../response/response");
let jwt = require("jsonwebtoken");

const authorization = (req, res, next) => {
  try {
    let token = req.headers.authorization;
    console.log(token);

    jwt.verify(token, process.env.SECRETKEY, async (err, user) => {
      if (err) {
        console.log(err);

        return helper.Unauthorized(res, "Unauthorized.");
      } else {
        return next();
      }
    });
  } catch (err) {
    console.log(err);

    return helper.Unauthorized(res, "Unauthorized.");
  }
};

module.exports = {
  authorization,
};
