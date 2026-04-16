import {
  AppBar, Toolbar, Typography, IconButton, Badge,
  Avatar, Box, InputBase, Tooltip,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';

export default function Header({ title }) {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        color: '#333',
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" fontWeight={700} sx={{ color: '#06997d', flexGrow: 0, mr: 3 }}>
          {title}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#f0f4f3',
            borderRadius: 2,
            px: 2,
            py: 0.5,
            flex: 1,
            maxWidth: 400,
          }}
        >
          <SearchIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
          <InputBase placeholder="Pesquisar..." sx={{ fontSize: 14, flex: 1 }} />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Tooltip title="Notificações">
          <IconButton>
            <Badge badgeContent={4} color="error">
              <NotificationsIcon sx={{ color: '#666' }} />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title="Brenda Santiago">
          <Avatar
            sx={{ bgcolor: '#06997d', width: 36, height: 36, fontSize: 14, cursor: 'pointer' }}
          >
            BS
          </Avatar>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
