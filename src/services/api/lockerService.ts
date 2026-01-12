import apiClient from './config';
import {Locker, Compartment} from '../../types';

export const lockerService = {
  async getLockers(): Promise<Locker[]> {
    try {
      // Mock data - replace with actual API call
      // const response = await apiClient.get('/lockers');
      
      const mockLockers: Locker[] = [
        {
          id: 'LOCKER-001',
          location: 'Main Entrance',
          qrCode: 'LOCKER-001',
          totalCompartments: 12,
          availableCompartments: 6,
          compartments: Array.from({length: 12}, (_, i) => ({
            id: `comp-${i + 1}`,
            number: i + 1,
            status: i < 6 ? 'occupied' : 'available',
            orderId: i < 6 ? `ORD-${String(i + 1).padStart(3, '0')}` : undefined,
            customerName: i < 6 ? `Customer ${i + 1}` : undefined,
            assignedAt: i < 6 ? new Date() : undefined,
          })),
        },
        {
          id: 'LOCKER-002',
          location: 'Second Floor',
          qrCode: 'LOCKER-002',
          totalCompartments: 12,
          availableCompartments: 9,
          compartments: Array.from({length: 12}, (_, i) => ({
            id: `comp-${i + 13}`,
            number: i + 1,
            status: i < 3 ? 'occupied' : 'available',
            orderId: i < 3 ? `ORD-${String(i + 7).padStart(3, '0')}` : undefined,
            customerName: i < 3 ? `Customer ${i + 7}` : undefined,
            assignedAt: i < 3 ? new Date() : undefined,
          })),
        },
      ];

      return mockLockers;
    } catch (error) {
      console.error('Error fetching lockers:', error);
      throw error;
    }
  },

  async getLockerById(id: string): Promise<Locker> {
    try {
      const lockers = await this.getLockers();
      const locker = lockers.find(l => l.id === id);
      if (!locker) {
        throw new Error('Locker not found');
      }
      return locker;
    } catch (error) {
      console.error('Error fetching locker:', error);
      throw error;
    }
  },

  async getLockerByQRCode(qrCode: string): Promise<Locker> {
    try {
      const lockers = await this.getLockers();
      const locker = lockers.find(l => l.qrCode === qrCode);
      if (!locker) {
        throw new Error('Locker not found');
      }
      return locker;
    } catch (error) {
      console.error('Error fetching locker by QR:', error);
      throw error;
    }
  },

  async assignOrderToCompartment(
    lockerId: string,
    compartmentId: string,
    orderId: string,
  ): Promise<Locker> {
    try {
      // Mock - replace with actual API call
      // const response = await apiClient.post(`/lockers/${lockerId}/assign`, {
      //   compartmentId,
      //   orderId,
      // });
      
      const locker = await this.getLockerById(lockerId);
      const updatedCompartments = locker.compartments.map(comp => {
        if (comp.id === compartmentId) {
          return {
            ...comp,
            status: 'occupied' as const,
            orderId,
            customerName: 'Customer Name', // Get from order
            assignedAt: new Date(),
          };
        }
        return comp;
      });

      const availableCount = updatedCompartments.filter(
        c => c.status === 'available',
      ).length;

      return {
        ...locker,
        compartments: updatedCompartments,
        availableCompartments: availableCount,
      };
    } catch (error) {
      console.error('Error assigning order:', error);
      throw error;
    }
  },

  async releaseCompartment(lockerId: string, compartmentId: string): Promise<Locker> {
    try {
      // Mock - replace with actual API call
      // const response = await apiClient.delete(
      //   `/lockers/${lockerId}/compartments/${compartmentId}`,
      // );
      
      const locker = await this.getLockerById(lockerId);
      const updatedCompartments = locker.compartments.map(comp => {
        if (comp.id === compartmentId) {
          return {
            ...comp,
            status: 'available' as const,
            orderId: undefined,
            customerName: undefined,
            assignedAt: undefined,
          };
        }
        return comp;
      });

      const availableCount = updatedCompartments.filter(
        c => c.status === 'available',
      ).length;

      return {
        ...locker,
        compartments: updatedCompartments,
        availableCompartments: availableCount,
      };
    } catch (error) {
      console.error('Error releasing compartment:', error);
      throw error;
    }
  },
};

