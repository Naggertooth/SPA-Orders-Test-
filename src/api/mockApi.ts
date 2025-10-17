import type { OrderDetails, OrderHistoryEntry, OrderItem, UpdateStatusPayload } from '../types';
import { OrderStatus } from '../types';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomFail(probability = 0.15) {
  if (Math.random() < probability) {
    const error = new Error('Сбой сети. Повторите попытку.');
    // @ts-expect-error add marker
    error.__isNetwork = true;
    throw error;
  }
}

// in-memory DB
const orders: OrderDetails[] = (() => {
  const now = new Date();
  const articleTitles = ['foo', 'bar', 'baz', 'qux'];
  let titleCounter = 0;
  const makeOrder = (id: number, status: OrderStatus): OrderDetails => ({
    id: String(id),
    title: articleTitles[titleCounter++ % articleTitles.length],
    description: `Описание статьи номер ${id}. Это тестовые данные для заказов.`,
    createdAt: new Date(now.getTime() - id * 36_00_000).toISOString(),
    status,
    history: [
      {
        id: `${id}-1`,
        status: OrderStatus.Created,
        changedAt: new Date(now.getTime() - id * 36_00_000).toISOString(),
        note: 'Заказ создан',
      },
    ],
  });

  const list: OrderDetails[] = [
    makeOrder(101, OrderStatus.Created),
    makeOrder(102, OrderStatus.InProgress),
    makeOrder(103, OrderStatus.Review),
    makeOrder(104, OrderStatus.Done),
  ];

  // enrich review/done links
  list.forEach((o) => {
    if (o.status === OrderStatus.Review) {
      const entry: OrderHistoryEntry = {
        id: `${o.id}-rv`,
        status: OrderStatus.Review,
        changedAt: new Date(now.getTime() - 18_00_000).toISOString(),
        note: 'Отправлено на проверку',
        reviewLink: 'https://habr.com/ru/articles/000000/',
      };
      o.history.push(entry);
    }
    if (o.status === OrderStatus.Done) {
      const review: OrderHistoryEntry = {
        id: `${o.id}-rv`,
        status: OrderStatus.Review,
        changedAt: new Date(now.getTime() - 28_00_000).toISOString(),
        note: 'Отправлено на проверку',
        reviewLink: 'https://habr.com/ru/articles/000000/',
      };
      const done: OrderHistoryEntry = {
        id: `${o.id}-dn`,
        status: OrderStatus.Done,
        changedAt: new Date(now.getTime() - 8_00_000).toISOString(),
        note: 'Принято',
      };
      o.history.push(review, done);
      o.finalLink = 'https://medium.com/@example/final-article-12345';
    }
  });

  return list;
})();

export const mockApi = {
  async listOrders(filter?: OrderStatus): Promise<OrderItem[]> {
    await delay(600);
    randomFail();
    const list = orders.map(({ id, title, createdAt, status }) => ({ id, title, createdAt, status }));
    return filter ? list.filter((o) => o.status === filter) : list;
  },

  async getOrderById(id: string): Promise<OrderDetails> {
    await delay(500);
    randomFail();
    const found = orders.find((o) => o.id === id);
    if (!found) throw new Error('Заказ не найден');
    return JSON.parse(JSON.stringify(found));
  },

  async updateStatus({ orderId, nextStatus }: UpdateStatusPayload): Promise<OrderDetails> {
    await delay(800);
    randomFail();
    const found = orders.find((o) => o.id === orderId);
    if (!found) throw new Error('Заказ не найден');

    const now = new Date().toISOString();
    const newEntry: OrderHistoryEntry = { id: `${orderId}-${found.history.length + 1}`, status: nextStatus, changedAt: now };
    if (nextStatus === OrderStatus.Review) newEntry.reviewLink = 'https://habr.com/ru/articles/000000/';
    if (nextStatus === OrderStatus.Done) found.finalLink = 'https://medium.com/@example/final-article-12345';
    found.history.push(newEntry);
    found.status = nextStatus;
    return JSON.parse(JSON.stringify(found));
  },
};


