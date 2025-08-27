'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Videos', [
      {
        title: 'Perro bailando salsa',
        url: 'https://www.example.com/video1.mp4',
        thumbnail: 'https://www.example.com/thumb1.jpg',
        description: 'Un perro con ritmo latino',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Gato DJ',
        url: 'https://www.example.com/video2.mp4',
        thumbnail: 'https://www.example.com/thumb2.jpg',
        description: 'Este gato mezcla mejor que muchos DJs',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Reacción al primer café del día',
        url: 'https://www.example.com/video3.mp4',
        thumbnail: 'https://www.example.com/thumb3.jpg',
        description: 'Relatable.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Videos', null, {});
  }
};
