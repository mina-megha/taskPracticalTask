const Joi = require("joi");
let taskSchema = Joi.object({
  task: Joi.string().required(),
  description: Joi.string().required(),
  priority: Joi.string().required().valid("1", "2", "3"),
  status: Joi.string()
    .required()
    .valid("created", "assigned", "inprogress", "completed"),
  startDate: Joi.string().required(),
  endDate: Joi.string().required(),
  hours: Joi.number().required(),
});

let taskUpdateSchema = Joi.object({
  status: Joi.string()
    .required()
    .valid("created", "assigned", "inprogress", "completed"),
});
module.exports = {
  taskSchema,
  taskUpdateSchema,
};
