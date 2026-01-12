import {create} from 'zustand';
import {Locker} from '../types';
import {lockerService} from '../services/api/lockerService';

interface LockerState {
  lockers: Locker[];
  currentLocker: Locker | null;
  isLoading: boolean;
  fetchLockers: () => Promise<void>;
  fetchLockerById: (id: string) => Promise<void>;
  fetchLockerByQR: (qrCode: string) => Promise<void>;
  assignOrder: (lockerId: string, compartmentId: string, orderId: string) => Promise<void>;
  releaseCompartment: (lockerId: string, compartmentId: string) => Promise<void>;
  setCurrentLocker: (locker: Locker | null) => void;
}

export const useLockerStore = create<LockerState>((set, get) => ({
  lockers: [],
  currentLocker: null,
  isLoading: false,

  fetchLockers: async () => {
    try {
      set({isLoading: true});
      const lockers = await lockerService.getLockers();
      set({lockers, isLoading: false});
    } catch (error) {
      console.error('Error fetching lockers:', error);
      set({isLoading: false});
    }
  },

  fetchLockerById: async (id: string) => {
    try {
      set({isLoading: true});
      const locker = await lockerService.getLockerById(id);
      set({currentLocker: locker, isLoading: false});
    } catch (error) {
      console.error('Error fetching locker:', error);
      set({isLoading: false});
    }
  },

  fetchLockerByQR: async (qrCode: string) => {
    try {
      set({isLoading: true});
      const locker = await lockerService.getLockerByQRCode(qrCode);
      set({currentLocker: locker, isLoading: false});
    } catch (error) {
      console.error('Error fetching locker by QR:', error);
      set({isLoading: false});
      throw error;
    }
  },

  assignOrder: async (lockerId: string, compartmentId: string, orderId: string) => {
    try {
      const updatedLocker = await lockerService.assignOrderToCompartment(
        lockerId,
        compartmentId,
        orderId,
      );
      const lockers = get().lockers.map(locker =>
        locker.id === lockerId ? updatedLocker : locker,
      );
      set({
        lockers,
        currentLocker:
          get().currentLocker?.id === lockerId
            ? updatedLocker
            : get().currentLocker,
      });
    } catch (error) {
      console.error('Error assigning order:', error);
      throw error;
    }
  },

  releaseCompartment: async (lockerId: string, compartmentId: string) => {
    try {
      const updatedLocker = await lockerService.releaseCompartment(
        lockerId,
        compartmentId,
      );
      const lockers = get().lockers.map(locker =>
        locker.id === lockerId ? updatedLocker : locker,
      );
      set({
        lockers,
        currentLocker:
          get().currentLocker?.id === lockerId
            ? updatedLocker
            : get().currentLocker,
      });
    } catch (error) {
      console.error('Error releasing compartment:', error);
      throw error;
    }
  },

  setCurrentLocker: (locker: Locker | null) => {
    set({currentLocker: locker});
  },
}));

