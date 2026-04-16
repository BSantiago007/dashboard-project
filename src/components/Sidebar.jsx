import {
  Drawer, List, ListItem, ListItemIcon, ListItemText,
  ListItemButton, Box, Typography, Divider,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SettingsIcon from '@mui/icons-material/Settings';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon /> },
  { label: 'Usuários', icon: <PeopleIcon /> },
  { label: 'Relatórios', icon: <BarChartIcon /> },
  { label: 'Pedidos', icon: <ShoppingCartIcon /> },
  { label: 'Configurações', icon: <SettingsIcon /> },
];

export default function Sidebar({ selected, onSelect }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 3, pb: 2 }}>
        <Typography variant="h6" fontWeight={700} color="white" letterSpacing={1}>
          AdminPanel
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          v1.0.0
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
      <List sx={{ pt: 1 }}>
        {navItems.map(({ label, icon }) => (
          <ListItem key={label} disablePadding>
            <ListItemButton
              selected={selected === label}
              onClick={() => onSelect(label)}
              sx={{
                mx: 1,
                borderRadius: 2,
                mb: 0.5,
                color: 'rgba(255,255,255,0.85)',
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  '& .MuiListItemIcon-root': { color: '#ffffff' },
                },
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.12)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'rgba(255,255,255,0.75)', minWidth: 40 }}>
                {icon}
              </ListItemIcon>
              <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
