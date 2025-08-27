"use strict";

const { Sequelize } = require("sequelize");
const config = require("../config/config.js").development;

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importa los modelos
db.Video = require("./video")(sequelize, Sequelize);
db.Like = require("./like")(sequelize, Sequelize);
db.Comment = require("./comment")(sequelize, Sequelize);

// Ejecuta asociaciones si existen
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;

