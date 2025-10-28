// Mock data
const servers = [
  { id: 1, name: 'Server 1', ipAddress: '192.168.1.1', os: 'Ubuntu' },
  { id: 2, name: 'Server 2', ipAddress: '192.168.1.2', os: 'Windows Server' },
];

const databases = [
  { id: 1, name: 'DB 1', type: 'MySQL', host: 'localhost' },
  { id: 2, name: 'DB 2', type: 'PostgreSQL', host: 'localhost' },
];

const users = [
  { id: 1, username: 'admin', role: 'admin' },
  { id: 2, username: 'user', role: 'user' },
];

const auditLogs = [
  { id: 1, user: 'admin', action: 'Added new server "Server 3"', timestamp: '2023-10-27T10:00:00Z' },
  { id: 2, user: 'user', action: 'Viewed database "DB 2"', timestamp: '2023-10-27T10:05:00Z' },
];

// Mock API service
export const getServers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(servers);
    }, 500);
  });
};

export const updateUser = (updatedUser) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = users.findIndex((u) => u.id === updatedUser.id);
      if (index !== -1) {
        users[index] = updatedUser;
        resolve(updatedUser);
      }
    }, 500);
  });
};

export const deleteUser = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = users.findIndex((u) => u.id === id);
      if (index !== -1) {
        users.splice(index, 1);
        resolve(id);
      }
    }, 500);
  });
};

export const updateDatabase = (updatedDatabase) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = databases.findIndex((d) => d.id === updatedDatabase.id);
      if (index !== -1) {
        databases[index] = updatedDatabase;
        resolve(updatedDatabase);
      }
    }, 500);
  });
};

export const deleteDatabase = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = databases.findIndex((d) => d.id === id);
      if (index !== -1) {
        databases.splice(index, 1);
        resolve(id);
      }
    }, 500);
  });
};

export const updateServer = (updatedServer) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = servers.findIndex((s) => s.id === updatedServer.id);
      if (index !== -1) {
        servers[index] = updatedServer;
        resolve(updatedServer);
      }
    }, 500);
  });
};

export const deleteServer = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = servers.findIndex((s) => s.id === id);
      if (index !== -1) {
        servers.splice(index, 1);
        resolve(id);
      }
    }, 500);
  });
};

export const addServer = (server) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newServer = { id: servers.length + 1, ...server };
      servers.push(newServer);
      resolve(newServer);
    }, 500);
  });
};

export const getDatabases = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(databases);
    }, 500);
  });
};

export const addDatabase = (database) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newDatabase = { id: databases.length + 1, ...database };
      databases.push(newDatabase);
      resolve(newDatabase);
    }, 500);
  });
};

export const getUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 500);
  });
};

export const addUser = (user) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = { id: users.length + 1, ...user };
      users.push(newUser);
      resolve(newUser);
    }, 500);
  });
};

export const getAuditLogs = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(auditLogs);
    }, 500);
  });
};
