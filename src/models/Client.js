import { DataTypes } from 'sequelize';
import sequelize from '../db/connection.js';

const Client = sequelize.define('Client', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  industry: {
    type: DataTypes.STRING,
    allowNull: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  avatarInitials: {
    type: DataTypes.STRING,
    allowNull: true
  },
  avatarColor: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'primary' // 'primary', 'violet', 'emerald'
  }
});

export default Client;
