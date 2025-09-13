let db = require("../models/index");
const { Ok, UnHandleError, BadRequest } = require("../response/response");
const { taskSchema, taskUpdateSchema } = require("./../schema/task.schema");
let Task = db.tasks;
const { Op } = db.Sequelize;

const createTask = async (req, res) => {
  try {
    const { error } = taskSchema.validate(req.body);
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

    let task = await Task.findOne({ where: { task: body.task } });
    if (task) {
      return BadRequest(res, { message: "task already  exists" }, {});
    }

    const data = await Task.create(req.body);

    return Ok(res, { message: "Task created successfully" }, { data: data });
  } catch (error) {
    console.log(error);

    return UnHandleError(res, error);
  }
};

const getAllTask = async (req, res) => {
  try {
    const params = req.query;

    const limit = params.limit ? Number(params.limit) : 10;
    const page = params.page ? Number(params.page - 1) * limit : 0;

    const orderBy = params.orderby ? params.orderby : "desc";
    const orderColumn = params.orderColumn ? params.orderColumn : "id";

    let where = [];
    if (params.keyword) {
      where.push({ task: { [Op.like]: `%${params.keyword}%` } });
    }

    let task = await Task.findAndCountAll({
      where: where,
      offset: page,
      limit: limit,
      order: [[orderBy, orderColumn]],
    });

    return Ok(res, { message: "Task list fetched successfully" }, task);
  } catch (error) {
    return UnHandleError(res, error);
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { error } = taskUpdateSchema.validate(req.body);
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

    let task = await Task.findOne({ where: { id: id } });

    if (!task) {
      return BadRequest(res, { message: "task not  exists" }, {});
    }

    const { status } = req.body;

    if (status === task.status) {
      return Ok(res, { message: "Already updated" }, {});
    }
    await Task.update({ status: status }, { where: { id: id } });

    return Ok(res, { message: "Task updated successfully" }, { id: task.id });
  } catch (error) {
    return UnHandleError(res, error);
  }
};

module.exports = {
  createTask,
  getAllTask,
  updateTaskStatus,
};
