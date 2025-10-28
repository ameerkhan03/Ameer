import React from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const DashboardPage = () => {
  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                Total Servers
              </Typography>
              <Typography variant="h3" color="text.secondary">
                15
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                Total Databases
              </Typography>
              <Typography variant="h3" color="text.secondary">
                25
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

export default DashboardPage;
