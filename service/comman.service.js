let findOne = async (db, fieldName, fieldValue) => {
  return await db.findOne({ where: { [fieldName]: fieldValue } });
};
let create = async (db, obj) => {
  return await db.create(obj);
};

module.exports = {
  findOne,
  create,
};
