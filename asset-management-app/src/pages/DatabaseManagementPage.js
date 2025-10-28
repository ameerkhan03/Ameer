import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Modal, Box, Typography, TextField, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { getDatabases, addDatabase, updateDatabase, deleteDatabase } from '../services/api';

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

const DatabaseManagementPage = () => {
  const [databases, setDatabases] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingDatabase, setEditingDatabase] = useState(null);
  const [databaseToDelete, setDatabaseToDelete] = useState(null);

  useEffect(() => {
    getDatabases().then(setDatabases);
  }, []);

  const handleOpen = (database = null) => {
    setEditingDatabase(database);
    setOpen(true);
  };

  const handleClose = () => {
    setEditingDatabase(null);
    setOpen(false);
  };

  const handleSave = () => {
    if (editingDatabase && editingDatabase.id) {
      updateDatabase(editingDatabase).then((updated) => {
        setDatabases(databases.map((d) => (d.id === updated.id ? updated : d)));
        handleClose();
      });
    } else {
      addDatabase(editingDatabase).then((added) => {
        setDatabases([...databases, added]);
        handleClose();
      });
    }
  };

  const handleDelete = () => {
    deleteDatabase(databaseToDelete.id).then(() => {
      setDatabases(databases.filter((d) => d.id !== databaseToDelete.id));
      setDatabaseToDelete(null);
    });
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'type', headerName: 'Type', width: 150 },
    { field: 'host', headerName: 'Host', width: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <Button onClick={() => handleOpen(params.row)}>Edit</Button>
          <Button onClick={() => setDatabaseToDelete(params.row)}>Delete</Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Database Management
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()}>Add Database</Button>
      <div style={{ height: 400, width: '100%', marginTop: '20px' }}>
        <DataGrid rows={databases} columns={columns} pageSize={5} checkboxSelection />
      </div>
      <Modal
        open={open}
        onClose={handleClose}
      >
        <Box sx={style}>
          <Typography variant="h6">{editingDatabase?.id ? 'Edit Database' : 'Add New Database'}</Typography>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={editingDatabase?.name || ''}
            onChange={(e) => setEditingDatabase({ ...editingDatabase, name: e.target.value })}
          />
          <TextField
            label="Type"
            fullWidth
            margin="normal"
            value={editingDatabase?.type || ''}
            onChange={(e) => setEditingDatabase({ ...editingDatabase, type: e.target.value })}
          />
          <TextField
            label="Host"
            fullWidth
            margin="normal"
            value={editingDatabase?.host || ''}
            onChange={(e) => setEditingDatabase({ ...editingDatabase, host: e.target.value })}
          />
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </Box>
      </Modal>
      <Dialog
        open={!!databaseToDelete}
        onClose={() => setDatabaseToDelete(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete database "{databaseToDelete?.name}"?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDatabaseToDelete(null)}>Cancel</Button>
          <Button onClick={handleDelete} color="primary">Delete</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default DatabaseManagementPage;
