let { userSchema, loginSchema } = require("../schema/user.schema");
let { Ok, BadRequest, UnHandleError } = require("../response/response");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let db = require("../models/index");
const commanService = require("../service/comman.service");
let User = db.users;
const create = async (req, res) => {
  try {
    const { error, value } = userSchema.validate(req.body);
    if (error) {
      return BadRequest(
        res,
        ...error.details.map((err) => {
          return {
            message: err.message,
          };
        })
      );
    }

    let body = req.body;
    let findEmail = await User.findOne({ where: { email: body.email } });
    if (findEmail) {
      return BadRequest(res, { message: "Email already exists" }, {});
    }

    let password = bcrypt.hashSync(body.password, 10);

    req.body.password = password;
    let userObject = { ...req.body };

    let user = await commanService.create(User, userObject);
    delete user.password;
    return Ok(res, { message: "User registered successfully" }, { data: user });
  } catch (error) {
    console.log(error);

    return UnHandleError(res, error);
  }
};
const login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return BadRequest(
        res,
        ...error.details.map((err) => {
          return {
            message: err.message,
          };
        })
      );
    }

    const { email, password } = req.body;
    let user = await commanService.findOne(User, "email", email);
    if (!user) {
      return BadRequest(res, { message: "User not exists" }, {});
    }

    let isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) {
      return BadRequest(res, { message: "Password does not matched" }, {});
    }

    const token = jwt.sign({ userId: user.id }, process.env.SECRETKEY);

    delete user.password;

    return Ok(
      res,
      { message: "User logged in successfully" },
      { data: user, token }
    );
  } catch (error) {
    return UnHandleError(res, error);
  }
};

module.exports = { create, login };
