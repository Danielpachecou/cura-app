module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Likes', 'videoId', {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.changeColumn('Comments', 'videoId', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Likes', 'videoId', {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    await queryInterface.changeColumn('Comments', 'videoId', {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
  }
};
