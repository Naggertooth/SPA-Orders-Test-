import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { mockApi } from '../api/mockApi';
import type { OrderItem } from '../types';
import { OrderStatus, orderStatusLabel, formatDateShort } from '../types';
import {
  Alert,
  Card,
  CardActionArea,
  CardContent,
  Button,
  CircularProgress,
  MenuItem,
  Select,
  Stack,
  Typography,
  Link,
  Box,
  Tooltip,
} from '@mui/material';
// no Grid to avoid version API mismatch; use CSS grid via Box

export default function OrdersList() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<OrderStatus | 'ALL'>('ALL');
  const { data, isLoading, isError, refetch, error } = useQuery<OrderItem[]>({
    queryKey: ['orders', filter],
    queryFn: () => mockApi.listOrders(filter === 'ALL' ? undefined : filter),
  });

  const orders = useMemo(() => data ?? [], [data]);

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'stretch', sm: 'center' }} spacing={2}>
        <Typography variant="h5" sx={{ flex: 1 }}>Мои заказы</Typography>
        <Select
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value as OrderStatus | 'ALL')}
          sx={{ width: 220, bgcolor: 'background.paper' }}
          MenuProps={{ PaperProps: { sx: { bgcolor: 'background.paper' } } }}
        >
          <MenuItem value="ALL">Все статусы</MenuItem>
          {Object.values(OrderStatus).map((s) => (
            <MenuItem key={s} value={s}>{orderStatusLabel[s]}</MenuItem>
          ))}
        </Select>
      </Stack>

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {isError && (
        <Alert severity="error" action={<Link component="button" onClick={() => refetch()}>Повторить</Link>}>
          {(error as Error).message}
        </Alert>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 2 }}>
        {orders.map((o) => (
          <Box key={o.id}>
            <Card variant="outlined">
              <CardActionArea component={RouterLink} to={`/orders/${o.id}`}>
                <CardContent>
                  <Tooltip title="Открыть подробности">
                    <Typography variant="h6" gutterBottom>{o.title}</Typography>
                  </Tooltip>
                  <Typography variant="body2" color="text.secondary">ID: {o.id}</Typography>
                  <Typography variant="body2" color="text.secondary">Создан: {formatDateShort(o.createdAt)}</Typography>
                  <Typography variant="subtitle2" sx={{ mt: 1 }}>Статус: {orderStatusLabel[o.status]}</Typography>
                  <Box sx={{ mt: 1 }}>
                    <Button
                      size="small"
                      disableRipple
                      disableFocusRipple
                      sx={{
                        '&:hover': {
                          outline: 'none',
                        },
                      }}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        navigate(`/orders/${o.id}`);
                      }}
                    >
                      Подробнее
                    </Button>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Box>
        ))}
      </Box>
    </Stack>
  );
}


