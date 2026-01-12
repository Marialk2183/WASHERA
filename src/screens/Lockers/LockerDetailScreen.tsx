import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useLockerStore} from '../../store/lockerStore';
import {useOrderStore} from '../../store/orderStore';
import {Compartment} from '../../types';
import {COLORS} from '../../utils/constants';

interface LockerDetailScreenProps {
  navigation: any;
  route: any;
}

export default function LockerDetailScreen({
  navigation,
  route,
}: LockerDetailScreenProps) {
  const {lockerId, qrCode} = route.params || {};
  const {
    currentLocker,
    isLoading,
    fetchLockerById,
    fetchLockerByQR,
    assignOrder,
    releaseCompartment,
  } = useLockerStore();
  const {currentOrder, fetchOrderByQR} = useOrderStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (qrCode) {
      fetchLockerByQR(qrCode);
    } else if (lockerId) {
      fetchLockerById(lockerId);
    }
  }, [lockerId, qrCode]);

  const handleCompartmentPress = async (compartment: Compartment) => {
    if (compartment.status === 'occupied') {
      Alert.alert(
        'Compartment Occupied',
        `Order: ${compartment.orderId}\nCustomer: ${compartment.customerName}`,
        [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'Release',
            style: 'destructive',
            onPress: async () => {
              try {
                await releaseCompartment(
                  currentLocker!.id,
                  compartment.id,
                );
                Alert.alert('Success', 'Compartment released');
              } catch (error) {
                Alert.alert('Error', 'Failed to release compartment');
              }
            },
          },
        ],
      );
    } else if (compartment.status === 'available') {
      if (!selectedOrderId) {
        Alert.alert(
          'Select Order',
          'Please scan a bag QR code first to select an order',
          [
            {text: 'Cancel', style: 'cancel'},
            {
              text: 'Scan QR',
              onPress: () => {
                navigation.navigate('Scanner', {
                  scanType: 'order',
                  onScan: async (scannedData: string) => {
                    try {
                      await fetchOrderByQR(scannedData);
                      setSelectedOrderId(scannedData.replace('BAG-', ''));
                    } catch (error) {
                      Alert.alert('Error', 'Order not found');
                    }
                  },
                });
              },
            },
          ],
        );
      } else {
        Alert.alert(
          'Assign Order',
          `Assign order ${selectedOrderId} to compartment ${compartment.number}?`,
          [
            {text: 'Cancel', style: 'cancel'},
            {
              text: 'Assign',
              onPress: async () => {
                try {
                  await assignOrder(
                    currentLocker!.id,
                    compartment.id,
                    selectedOrderId,
                  );
                  Alert.alert('Success', 'Order assigned successfully');
                  setSelectedOrderId(null);
                } catch (error) {
                  Alert.alert('Error', 'Failed to assign order');
                }
              },
            },
          ],
        );
      }
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!currentLocker) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Locker not found</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Scanner', {scanType: 'locker'})}>
          <Text style={styles.buttonText}>Scan QR Code</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.lockerId}>{currentLocker.id}</Text>
          <Text style={styles.location}>📍 {currentLocker.location}</Text>
        </View>
        <View style={styles.stats}>
          <Text style={styles.statValue}>{currentLocker.availableCompartments}</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>
      </View>

      {selectedOrderId && (
        <View style={styles.selectedOrderBanner}>
          <Text style={styles.selectedOrderText}>
            Selected Order: {selectedOrderId}
          </Text>
          <TouchableOpacity onPress={() => setSelectedOrderId(null)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compartments</Text>
        <View style={styles.compartmentsGrid}>
          {currentLocker.compartments.map(compartment => (
            <TouchableOpacity
              key={compartment.id}
              style={[
                styles.compartment,
                compartment.status === 'available' && styles.compartmentAvailable,
                compartment.status === 'occupied' && styles.compartmentOccupied,
              ]}
              onPress={() => handleCompartmentPress(compartment)}>
              <Text style={styles.compartmentNumber}>{compartment.number}</Text>
              {compartment.status === 'available' ? (
                <Text style={styles.compartmentStatus}>✓</Text>
              ) : (
                <Text style={styles.compartmentStatus}>🔒</Text>
              )}
              {compartment.status === 'occupied' && (
                <View style={styles.compartmentInfo}>
                  <Text style={styles.compartmentOrderId} numberOfLines={1}>
                    {compartment.orderId}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: COLORS.success}]} />
          <Text style={styles.legendText}>Available</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: COLORS.error}]} />
          <Text style={styles.legendText}>Occupied</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  lockerId: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  stats: {
    alignItems: 'flex-end',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  selectedOrderBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    padding: 12,
    margin: 16,
    borderRadius: 8,
  },
  selectedOrderText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '600',
  },
  closeButton: {
    color: COLORS.surface,
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  compartmentsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  compartment: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 12,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  compartmentAvailable: {
    backgroundColor: COLORS.success + '20',
    borderColor: COLORS.success,
  },
  compartmentOccupied: {
    backgroundColor: COLORS.error + '20',
    borderColor: COLORS.error,
  },
  compartmentNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  compartmentStatus: {
    fontSize: 20,
  },
  compartmentInfo: {
    marginTop: 4,
    width: '100%',
  },
  compartmentOrderId: {
    fontSize: 8,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    padding: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: COLORS.text,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    padding: 20,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    margin: 20,
  },
  buttonText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});

