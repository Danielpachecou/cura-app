"use strict";

module.exports = (sequelize, DataTypes) => {
  const Like = sequelize.define("Like", {
    videoId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return Like;
};

