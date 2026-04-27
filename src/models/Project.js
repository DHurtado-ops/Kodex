import { DataTypes } from 'sequelize';
import sequelize from '../db/connection.js';
import Client from './Client.js';

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'En progreso', // 'En progreso', 'En revisión', 'Completado'
  },
  progress: {
    type: DataTypes.INTEGER,
    defaultValue: 0 // 0 a 100
  },
  clientId: {
    type: DataTypes.INTEGER,
    references: {
      model: Client,
      key: 'id'
    }
  }
});

// Relaciones
Client.hasMany(Project, { foreignKey: 'clientId' });
Project.belongsTo(Client, { foreignKey: 'clientId' });

export default Project;
