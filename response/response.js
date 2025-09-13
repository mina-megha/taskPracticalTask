function Response() {
  this.code = 200;
  this.success = true;
  this.message = "";
  this.data = [];
  this.err = {};
}

async function successCreateMessage(msg, payload) {
  let res = new Response();
  res.code = 201;
  res.success = true;
  res.message = msg;
  res.data = payload;
  res.err = {};
  return res;
}

async function failMessage(msg, code) {
  let res = new Response();
  res.code = code ? code : 400;
  res.success = false;
  res.message = msg;
  res.data = [];
  return res;
}

async function successMessage(msg, data) {
  let res = new Response();
  res.code = 200;
  res.success = true;
  res.message = msg;
  res.data = data;
  return res;
}

const Ok = async (res, msg, data) => {
  res.send({ code: 200, status: true, message: msg, data: data });
};
const BadRequest = async (res, msg) => {
  res.send({ code: 400, status: false, message: msg });
};
const UnHandleError = async (res, error) => {
  console.log(error);

  res.send({ code: 400, status: false, message: error?.message });
};
const Unauthorized = async (res, error) => {
  res.send({ code: 401, message: error });
};

module.exports = {
  failMessage,
  successCreateMessage,
  successMessage,
  Ok,
  BadRequest,
  UnHandleError,
  Unauthorized,
};
