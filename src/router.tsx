import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import OrdersList from './pages/OrdersList';
import OrderDetails from './pages/OrderDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <OrdersList /> },
      { path: 'orders/:id', element: <OrderDetails /> },
    ],
  },
]);


