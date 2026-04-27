import sequelize from './connection.js';
import Client from '../models/Client.js';
import Project from '../models/Project.js';
import User from '../models/User.js';

// Exportamos todo desde un solo lugar para facilitar la importación
export { sequelize, Client, Project, User };

export async function initDb() {
  // force: false asegura que no borramos los datos si ya existen
  await sequelize.sync({ force: false });

  // Crear usuario por defecto si no existe
  const usersCount = await User.count();
  if (usersCount === 0) {
    await User.create({
      firstName: 'Diego',
      lastName: 'Admin',
      email: 'diego@kodex.app',
      bio: 'Super Administrador del sistema Kodex.',
    });
  }

  // Crear clientes por defecto si no existen
  const clientsCount = await Client.count();
  if (clientsCount === 0) {
    const acme = await Client.create({
      name: 'Acme Corp',
      industry: 'Tecnología',
      email: 'contacto@acmecorp.com',
      phone: '+1 (555) 123-4567',
      avatarInitials: 'AC',
      avatarColor: 'primary'
    });

    const logitech = await Client.create({
      name: 'LogiTech Ltd',
      industry: 'Logística',
      email: 'info@logitech.com',
      phone: '+1 (555) 987-6543',
      avatarInitials: 'LT',
      avatarColor: 'violet'
    });

    const stark = await Client.create({
      name: 'Stark Industries',
      industry: 'Defensa & Energía',
      email: 'ceo@stark.com',
      phone: '+1 (555) 555-5555',
      avatarInitials: 'SI',
      avatarColor: 'emerald'
    });

    // Proyectos por defecto
    await Project.bulkCreate([
      { name: 'Rediseño Web E-commerce', status: 'En progreso', progress: 75, clientId: acme.id },
      { name: 'App Móvil de Entregas', status: 'En revisión', progress: 90, clientId: logitech.id },
      { name: 'Campaña Marketing Q3', status: 'Completado', progress: 100, clientId: stark.id }
    ]);
  }
}
