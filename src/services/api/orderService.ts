import apiClient from './config';
import {Order, OrderItem} from '../../types';

export const orderService = {
  async getOrders(): Promise<Order[]> {
    try {
      // Mock data - replace with actual API call
      // const response = await apiClient.get('/orders');
      
      const mockOrders: Order[] = [
        {
          id: 'ORD-001',
          customerName: 'John Smith',
          customerPhone: '+1234567890',
          orderType: 'Bulk',
          status: 'Sorting',
          items: [],
          totalPrice: 0,
          tax: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
          bagQRCode: 'BAG-ORD-001',
        },
        {
          id: 'ORD-002',
          customerName: 'Jane Doe',
          customerPhone: '+1234567891',
          orderType: 'Itemized',
          status: 'Washing',
          items: [
            {
              id: 'item-1',
              garmentType: 'Shirt',
              quantity: 3,
              unitPrice: 5.0,
              totalPrice: 15.0,
            },
          ],
          totalPrice: 15.0,
          tax: 1.5,
          createdAt: new Date(Date.now() - 3600000),
          updatedAt: new Date(),
          bagQRCode: 'BAG-ORD-002',
        },
      ];

      return mockOrders;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  async getOrderById(id: string): Promise<Order> {
    try {
      // Mock data - replace with actual API call
      // const response = await apiClient.get(`/orders/${id}`);
      
      const mockOrder: Order = {
        id,
        customerName: 'John Smith',
        customerPhone: '+1234567890',
        orderType: 'Bulk',
        status: 'Sorting',
        items: [],
        totalPrice: 0,
        tax: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        bagQRCode: `BAG-${id}`,
      };

      return mockOrder;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  },

  async getOrderByQRCode(qrCode: string): Promise<Order> {
    try {
      // Extract order ID from QR code (format: BAG-ORD-001)
      const orderId = qrCode.replace('BAG-', '');
      return this.getOrderById(orderId);
    } catch (error) {
      console.error('Error fetching order by QR:', error);
      throw error;
    }
  },

  async updateOrder(id: string, updates: Partial<Order>): Promise<Order> {
    try {
      // Mock - replace with actual API call
      // const response = await apiClient.put(`/orders/${id}`, updates);
      
      const order = await this.getOrderById(id);
      return {...order, ...updates, updatedAt: new Date()};
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  },

  async updateOrderStatus(id: string, status: Order['status']): Promise<Order> {
    return this.updateOrder(id, {status});
  },

  async addOrderItem(orderId: string, item: Omit<OrderItem, 'id'>): Promise<Order> {
    try {
      const order = await this.getOrderById(orderId);
      const newItem: OrderItem = {
        ...item,
        id: `item-${Date.now()}`,
      };

      const updatedItems = [...order.items, newItem];
      const subtotal = updatedItems.reduce((sum, item) => sum + item.totalPrice, 0);
      const tax = subtotal * 0.1;
      const totalPrice = subtotal + tax;

      return this.updateOrder(orderId, {
        items: updatedItems,
        totalPrice,
        tax,
      });
    } catch (error) {
      console.error('Error adding order item:', error);
      throw error;
    }
  },
};

