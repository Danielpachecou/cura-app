"use strict";

module.exports = (sequelize, DataTypes) => {
  const Video = sequelize.define(
    "Video",
    {
      title: DataTypes.STRING,
      url: DataTypes.STRING,
      thumbnail: DataTypes.STRING,
      description: DataTypes.TEXT,
    },
    {}
  );

  Video.associate = function (models) {
    Video.hasMany(models.Like, { foreignKey: "videoId", as: "likes" });
    Video.hasMany(models.Comment, { foreignKey: "videoId", as: "comments" });
  };

  return Video;
};
