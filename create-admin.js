import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

const password = await bcrypt.hash('admin123', 12);
console.log('Hashed password:', password);

const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'world_of_farmcraft'
});

await connection.execute(
  'UPDATE wof_user SET password = ?, admin = ?, difficulty = ?, life = ?, money = ? WHERE email = ?',
  [password, 1, 'easy', 100, 1000, 'kozerlak@gmail.com']
);

console.log('Admin user created successfully');
await connection.end();
