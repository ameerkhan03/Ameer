import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Modal, Box, Typography, TextField, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { getUsers, addUser, updateUser, deleteUser } from '../services/api';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const handleOpen = (user = null) => {
    setEditingUser(user);
    setOpen(true);
  };

  const handleClose = () => {
    setEditingUser(null);
    setOpen(false);
  };

  const handleSave = () => {
    if (editingUser && editingUser.id) {
      updateUser(editingUser).then((updated) => {
        setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
        handleClose();
      });
    } else {
      addUser(editingUser).then((added) => {
        setUsers([...users, added]);
        handleClose();
      });
    }
  };

  const handleDelete = () => {
    deleteUser(userToDelete.id).then(() => {
      setUsers(users.filter((u) => u.id !== userToDelete.id));
      setUserToDelete(null);
    });
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'username', headerName: 'Username', width: 150 },
    { field: 'role', headerName: 'Role', width: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <Button onClick={() => handleOpen(params.row)}>Edit</Button>
          <Button onClick={() => setUserToDelete(params.row)}>Delete</Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()}>Add User</Button>      <div style={{ height: 400, width: '100%', marginTop: '20px' }}>
        <DataGrid rows={users} columns={columns} pageSize={5} checkboxSelection />
      </div>
      <Modal
        open={open}
        onClose={handleClose}
      >
        <Box sx={style}>
          <Typography variant="h6">{editingUser?.id ? 'Edit User' : 'Add New User'}</Typography>
          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={editingUser?.username || ''}
            onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
          />
          <TextField
            label="Role"
            fullWidth
            margin="normal"
            value={editingUser?.role || ''}
            onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
          />
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </Box>
      </Modal>
      <Dialog
        open={!!userToDelete}
        onClose={() => setUserToDelete(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete user "{userToDelete?.username}"?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserToDelete(null)}>Cancel</Button>
          <Button onClick={handleDelete} color="primary">Delete</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default UserManagementPage;
