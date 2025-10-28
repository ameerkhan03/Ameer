import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Typography } from '@mui/material';
import { getAuditLogs } from '../services/api';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'user', headerName: 'User', width: 150 },
  { field: 'action', headerName: 'Action', width: 250 },
  { field: 'timestamp', headerName: 'Timestamp', width: 200 },
];

const AuditLogsPage = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getAuditLogs().then(setLogs);
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Audit Logs
      </Typography>
      <div style={{ height: 400, width: '100%', marginTop: '20px' }}>
        <DataGrid rows={logs} columns={columns} pageSize={5} />
      </div>
    </div>
  );
};

export default AuditLogsPage;
