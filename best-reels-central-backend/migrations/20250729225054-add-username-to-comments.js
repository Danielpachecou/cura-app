"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Comments", "username", {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "anon",
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("Comments", "username");
  },
};
