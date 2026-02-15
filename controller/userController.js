const connectDB = require('@/lib/db').default;
let bcrypt = require('bcrypt');

async function CreateUser(data) {
  try {
    let { name, email, password, gender, dateOfbirth } = data;
    console.log(data);
    if (!name || !email || !password || !gender || !dateOfbirth) {
      return { error: 'All fields are required' };
    }

    let hashedPassword = await bcrypt.hash(password, 10);
    const db = await connectDB();
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, gender, dateOfBirth) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, gender || null, dateOfbirth || null],
    );

    return { message: 'User created successfully', result };
  } catch (error) {
    console.error('Error creating user:', error);
    return { error: 'Error creating user' };
  }
}

async function GetUsers() {
  try {
    const db = await connectDB();

    const [users] = await db.query(
      'SELECT id, name, email, gender, dateOfBirth FROM users',
    );

    return { users };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { error: 'Failed to fetch users' };
  }
}

async function DeleteUser(id) {
  try {
    if (!id) {
      return { error: 'User id is required' };
    }

    let db = await connectDB();

    let [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return { error: 'User not found' };
    }

    return { message: 'User deleted successfully', result };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { error: 'Error deleting user' };
  }
}

async function UpdateUser(id, data) {
  try {
    if (!id) {
      return { error: 'User id is required' };
    }

    let { name, email, password, gender, dateOfbirth } = data;
    let db = await connectDB();
    let [result] = await db.query(
      'UPDATE users SET name = ?, email = ?, password = ?, gender = ?, dateOfBirth = ? WHERE id = ?',
      [name, email, password, gender, dateOfbirth, id],
    );

    if (result.affectedRows === 0) {
      return { error: 'User not found' };
    }

    return { message: 'User updated successfully', result };
  } catch (error) {
    console.log(error);
    return { error: 'Error updating user' };
  }
}

module.exports = {
  CreateUser,
  GetUsers,
  DeleteUser,
  UpdateUser,
};
