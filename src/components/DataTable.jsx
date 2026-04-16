import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, Chip, Typography, Box, Avatar,
} from '@mui/material';

const rows = [
  { id: '#001', cliente: 'Ana Lima', produto: 'Plano Pro', valor: 'R$ 299,00', status: 'Pago', data: '12/04/2026' },
  { id: '#002', cliente: 'Carlos Souza', produto: 'Plano Basic', valor: 'R$ 99,00', status: 'Pendente', data: '13/04/2026' },
  { id: '#003', cliente: 'Mariana Costa', produto: 'Plano Enterprise', valor: 'R$ 799,00', status: 'Pago', data: '13/04/2026' },
  { id: '#004', cliente: 'Pedro Alves', produto: 'Plano Pro', valor: 'R$ 299,00', status: 'Cancelado', data: '14/04/2026' },
  { id: '#005', cliente: 'Juliana Reis', produto: 'Plano Basic', valor: 'R$ 99,00', status: 'Pago', data: '15/04/2026' },
  { id: '#006', cliente: 'Roberto Nunes', produto: 'Plano Pro', valor: 'R$ 299,00', status: 'Pendente', data: '15/04/2026' },
  { id: '#007', cliente: 'Fernanda Dias', produto: 'Plano Enterprise', valor: 'R$ 799,00', status: 'Pago', data: '16/04/2026' },
];

const statusColor = {
  Pago: { color: '#06997d', bg: '#e8f5f1' },
  Pendente: { color: '#f59e0b', bg: '#fef3c7' },
  Cancelado: { color: '#e53935', bg: '#fdecea' },
};

function getInitials(name) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('');
}

export default function DataTable() {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} mb={2}>
        Últimos Pedidos
      </Typography>
      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e8eeec', borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ '& th': { backgroundColor: '#f0f4f3', fontWeight: 700, fontSize: 13 } }}>
              <TableCell>ID</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Produto</TableCell>
              <TableCell>Valor</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Data</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                sx={{ '&:hover': { backgroundColor: '#f9fdfb' }, '& td': { fontSize: 13 } }}
              >
                <TableCell sx={{ color: '#06997d', fontWeight: 600 }}>{row.id}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#06997d', fontSize: 12 }}>
                      {getInitials(row.cliente)}
                    </Avatar>
                    {row.cliente}
                  </Box>
                </TableCell>
                <TableCell>{row.produto}</TableCell>
                <TableCell fontWeight={600}>{row.valor}</TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={{
                      backgroundColor: statusColor[row.status].bg,
                      color: statusColor[row.status].color,
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  />
                </TableCell>
                <TableCell color="text.secondary">{row.data}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
