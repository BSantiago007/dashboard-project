import { Card, CardContent, Box, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

export default function MetricCard({ title, value, change, positive, icon, color }) {
  return (
    <Card elevation={0} sx={{ border: '1px solid #e8eeec', borderRadius: 3, height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500} mb={0.5}>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              {value}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 0.5 }}>
              {positive ? (
                <TrendingUpIcon sx={{ fontSize: 16, color: '#06997d' }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: 16, color: '#e53935' }} />
              )}
              <Typography
                variant="caption"
                fontWeight={600}
                sx={{ color: positive ? '#06997d' : '#e53935' }}
              >
                {change}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                vs mês anterior
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              bgcolor: color || '#e8f5f1',
              borderRadius: 2,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
