import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { mockApi } from '../api/mockApi';
import type { OrderDetails as TOrderDetails } from '../types';
import { OrderStatus, orderStatusLabel, formatDateShort } from '../types';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Link,
  Stack,
  Typography,
} from '@mui/material';

function getNextStatuses(current: OrderStatus): OrderStatus[] {
  switch (current) {
    case OrderStatus.Created:
      return [OrderStatus.InProgress];
    case OrderStatus.InProgress:
      return [OrderStatus.Review];
    case OrderStatus.Review:
      return [OrderStatus.Done];
    default:
      return [];
  }
}

export default function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error, refetch } = useQuery<TOrderDetails>({
    queryKey: ['order', id],
    queryFn: () => mockApi.getOrderById(id!),
    enabled: !!id,
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: (nextStatus: OrderStatus) => mockApi.updateStatus({ orderId: id!, nextStatus }),
    onSuccess: (updated) => {
      queryClient.setQueryData(['order', id], updated);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setErrorMsg(null);
    },
    onError: (e: unknown) => setErrorMsg(e instanceof Error ? e.message : 'Ошибка обновления'),
  });

  const nextStatuses = useMemo(() => (data ? getNextStatuses(data.status) : []), [data]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Alert
        severity="error"
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', py: 2, gap: 1 }}
      >
        <Typography variant="body2">{(error as Error).message}</Typography>
        <Box sx={{ height: 16 }} />
        <Button variant="outlined" onClick={() => refetch()}>Повторить</Button>
      </Alert>
    );
  }
  if (!data) return null;

  return (
    <Stack spacing={2}>
      <Typography variant="h5">{data.title}</Typography>
      <Typography variant="body1" color="text.secondary">{data.description}</Typography>
      <Typography variant="body2" color="text.secondary">ID: {data.id} • Дата: {formatDateShort(data.createdAt)}</Typography>
      <Typography variant="subtitle1">Текущий статус: {orderStatusLabel[data.status]}</Typography>

      {errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <Stack direction="row" spacing={1}>
        {nextStatuses.map((s) => (
          <Button
            key={s}
            variant="contained"
            onClick={() => mutation.mutate(s)}
            disabled={mutation.isPending}
            startIcon={mutation.isPending ? <CircularProgress size={16} /> : undefined}
          >
            {mutation.isPending ? 'Обновление...' : `Изменить статус → ${orderStatusLabel[s]}`}
          </Button>
        ))}
      </Stack>

      <Divider />
      <Typography variant="h6">История</Typography>
      <Stack spacing={1}>
        {data.history.map((h) => (
          <Card key={h.id} variant="outlined">
            <CardContent>
              <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={1}>
                <Typography variant="subtitle2">{orderStatusLabel[h.status]}</Typography>
                <Typography variant="body2" color="text.secondary">{formatDateShort(h.changedAt)}</Typography>
              </Stack>
              {h.note && <Typography variant="body2" sx={{ mt: 1 }}>{h.note}</Typography>}
              {h.reviewLink && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Ссылка на ревью: <Link href={h.reviewLink} target="_blank" rel="noreferrer">открыть</Link>
                </Typography>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>

      {data.finalLink && (
        <Alert severity="success">
          Готово! Итоговая статья: <Link href={data.finalLink} target="_blank" rel="noreferrer">открыть</Link>
        </Alert>
      )}
    </Stack>
  );
}


