const users = [];

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.id = `${name}-${Date.now()}`;
  }

  static register(name, email) {
    if (!name || !email) throw new Error('Name and email required');
    const user = new User(name, email);
    users.push(user);
    return user;
  }

  static getAll() {
    return users;
  }
}

module.exports = User;
