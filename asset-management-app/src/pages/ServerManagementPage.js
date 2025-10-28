import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Modal, Box, Typography, TextField, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { getServers, addServer, updateServer, deleteServer } from '../services/api';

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

const ServerManagementPage = () => {
  const [servers, setServers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingServer, setEditingServer] = useState(null);
  const [serverToDelete, setServerToDelete] = useState(null);

  useEffect(() => {
    getServers().then(setServers);
  }, []);

  const handleOpen = (server = null) => {
    setEditingServer(server);
    setOpen(true);
  };

  const handleClose = () => {
    setEditingServer(null);
    setOpen(false);
  };

  const handleSave = () => {
    if (editingServer && editingServer.id) {
      updateServer(editingServer).then((updated) => {
        setServers(servers.map((s) => (s.id === updated.id ? updated : s)));
        handleClose();
      });
    } else {
      addServer(editingServer).then((added) => {
        setServers([...servers, added]);
        handleClose();
      });
    }
  };

  const handleDelete = () => {
    deleteServer(serverToDelete.id).then(() => {
      setServers(servers.filter((s) => s.id !== serverToDelete.id));
      setServerToDelete(null);
    });
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'ipAddress', headerName: 'IP Address', width: 150 },
    { field: 'os', headerName: 'Operating System', width: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <Button onClick={() => handleOpen(params.row)}>Edit</Button>
          <Button onClick={() => setServerToDelete(params.row)}>Delete</Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Server Management
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()}>Add Server</Button>
      <div style={{ height: 400, width: '100%', marginTop: '20px' }}>
        <DataGrid rows={servers} columns={columns} pageSize={5} checkboxSelection />
      </div>
      <Modal
        open={open}
        onClose={handleClose}
      >
        <Box sx={style}>
          <Typography variant="h6">{editingServer?.id ? 'Edit Server' : 'Add New Server'}</Typography>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={editingServer?.name || ''}
            onChange={(e) => setEditingServer({ ...editingServer, name: e.target.value })}
          />
          <TextField
            label="IP Address"
            fullWidth
            margin="normal"
            value={editingServer?.ipAddress || ''}
            onChange={(e) => setEditingServer({ ...editingServer, ipAddress: e.target.value })}
          />
          <TextField
            label="Operating System"
            fullWidth
            margin="normal"
            value={editingServer?.os || ''}
            onChange={(e) => setEditingServer({ ...editingServer, os: e.target.value })}
          />
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </Box>
      </Modal>
      <Dialog
        open={!!serverToDelete}
        onClose={() => setServerToDelete(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete server "{serverToDelete?.name}"?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setServerToDelete(null)}>Cancel</Button>
          <Button onClick={handleDelete} color="primary">Delete</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ServerManagementPage;
