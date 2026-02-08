// Mock database for testing without MongoDB
const users = [
  {
    _id: "1",
    email: "test@example.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi" // "password"
  }
];

const mockDb = {
  users: {
    findOne: async (query) => {
      return users.find(user => user.email === query.email);
    },
    create: async (userData) => {
      const newUser = { ...userData, _id: Date.now().toString() };
      users.push(newUser);
      return newUser;
    }
  }
};

module.exports = mockDb;
