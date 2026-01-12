import {create} from 'zustand';
import {Order} from '../types';
import {orderService} from '../services/api/orderService';

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  fetchOrders: () => Promise<void>;
  fetchOrderById: (id: string) => Promise<void>;
  fetchOrderByQR: (qrCode: string) => Promise<void>;
  updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
  addOrderItem: (orderId: string, item: any) => Promise<void>;
  setCurrentOrder: (order: Order | null) => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  currentOrder: null,
  isLoading: false,

  fetchOrders: async () => {
    try {
      set({isLoading: true});
      const orders = await orderService.getOrders();
      set({orders, isLoading: false});
    } catch (error) {
      console.error('Error fetching orders:', error);
      set({isLoading: false});
    }
  },

  fetchOrderById: async (id: string) => {
    try {
      set({isLoading: true});
      const order = await orderService.getOrderById(id);
      set({currentOrder: order, isLoading: false});
    } catch (error) {
      console.error('Error fetching order:', error);
      set({isLoading: false});
    }
  },

  fetchOrderByQR: async (qrCode: string) => {
    try {
      set({isLoading: true});
      const order = await orderService.getOrderByQRCode(qrCode);
      set({currentOrder: order, isLoading: false});
    } catch (error) {
      console.error('Error fetching order by QR:', error);
      set({isLoading: false});
      throw error;
    }
  },

  updateOrderStatus: async (id: string, status: Order['status']) => {
    try {
      await orderService.updateOrderStatus(id, status);
      const orders = get().orders.map(order =>
        order.id === id ? {...order, status} : order,
      );
      const currentOrder = get().currentOrder;
      set({
        orders,
        currentOrder:
          currentOrder?.id === id ? {...currentOrder, status} : currentOrder,
      });
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  },

  addOrderItem: async (orderId: string, item: any) => {
    try {
      const updatedOrder = await orderService.addOrderItem(orderId, item);
      const orders = get().orders.map(order =>
        order.id === orderId ? updatedOrder : order,
      );
      set({
        orders,
        currentOrder:
          get().currentOrder?.id === orderId ? updatedOrder : get().currentOrder,
      });
    } catch (error) {
      console.error('Error adding order item:', error);
      throw error;
    }
  },

  setCurrentOrder: (order: Order | null) => {
    set({currentOrder: order});
  },
}));

