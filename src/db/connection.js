import { Sequelize } from 'sequelize';

// Conexión a base de datos MySQL (XAMPP por defecto)
const sequelize = new Sequelize('kodex_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // Opcional: poner en console.log para ver las queries
});

export default sequelize;
