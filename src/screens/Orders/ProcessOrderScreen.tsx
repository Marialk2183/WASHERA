import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useOrderStore} from '../../store/orderStore';
import {GARMENT_TYPES, GARMENT_PRICES, STATUS_FLOW, Order} from '../../types';
import {COLORS} from '../../utils/constants';

interface ProcessOrderScreenProps {
  navigation: any;
  route: any;
}

export default function ProcessOrderScreen({navigation, route}: ProcessOrderScreenProps) {
  const {orderId, qrCode} = route.params || {};
  const {
    currentOrder,
    isLoading,
    fetchOrderById,
    fetchOrderByQR,
    updateOrderStatus,
    addOrderItem,
    setCurrentOrder,
  } = useOrderStore();

  const [newItem, setNewItem] = useState({
    garmentType: '',
    quantity: 1,
    notes: '',
  });

  useEffect(() => {
    if (qrCode) {
      fetchOrderByQR(qrCode);
    } else if (orderId) {
      fetchOrderById(orderId);
    }
  }, [orderId, qrCode]);

  const handleAddItem = async () => {
    if (!newItem.garmentType || !currentOrder) {
      Alert.alert('Error', 'Please select a garment type');
      return;
    }

    try {
      const unitPrice = GARMENT_PRICES[newItem.garmentType] || 5.0;
      await addOrderItem(currentOrder.id, {
        garmentType: newItem.garmentType,
        quantity: newItem.quantity,
        unitPrice,
        totalPrice: unitPrice * newItem.quantity,
        notes: newItem.notes,
      });

      setNewItem({garmentType: '', quantity: 1, notes: ''});
      Alert.alert('Success', 'Item added successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to add item');
    }
  };

  const handleStatusUpdate = async (status: Order['status']) => {
    if (!currentOrder) return;

    try {
      await updateOrderStatus(currentOrder.id, status);
      Alert.alert('Success', `Status updated to ${status}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!currentOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Order not found</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Scanner', {scanType: 'order'})}>
          <Text style={styles.buttonText}>Scan QR Code</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.orderId}>{currentOrder.id}</Text>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                currentOrder.status === 'Ready for Pickup'
                  ? COLORS.success
                  : COLORS.warning,
            },
          ]}>
          <Text style={styles.statusText}>{currentOrder.status}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Customer</Text>
        <Text style={styles.value}>{currentOrder.customerName}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Order Type</Text>
        <Text style={styles.value}>{currentOrder.orderType}</Text>
      </View>

      {/* Status Workflow */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Update Status</Text>
        <View style={styles.statusContainer}>
          {STATUS_FLOW.map(status => (
            <TouchableOpacity
              key={status}
              style={[
                styles.statusButton,
                currentOrder.status === status && styles.statusButtonActive,
              ]}
              onPress={() => handleStatusUpdate(status as Order['status'])}>
              <Text
                style={[
                  styles.statusButtonText,
                  currentOrder.status === status && styles.statusButtonTextActive,
                ]}>
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Add Items (for Bulk Orders) */}
      {currentOrder.orderType === 'Bulk' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Garments</Text>
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Select Garment Type"
              value={newItem.garmentType}
              onChangeText={text => setNewItem({...newItem, garmentType: text})}
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {GARMENT_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.garmentChip,
                    newItem.garmentType === type && styles.garmentChipActive,
                  ]}
                  onPress={() => setNewItem({...newItem, garmentType: type})}>
                  <Text
                    style={[
                      styles.garmentChipText,
                      newItem.garmentType === type && styles.garmentChipTextActive,
                    ]}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TextInput
              style={styles.input}
              placeholder="Quantity"
              keyboardType="numeric"
              value={newItem.quantity.toString()}
              onChangeText={text =>
                setNewItem({...newItem, quantity: parseInt(text) || 1})
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Notes (optional)"
              value={newItem.notes}
              onChangeText={text => setNewItem({...newItem, notes: text})}
              multiline
            />

            <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
              <Text style={styles.addButtonText}>Add Item</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Items List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        {currentOrder.items.length === 0 ? (
          <Text style={styles.emptyText}>No items added yet</Text>
        ) : (
          currentOrder.items.map(item => (
            <View key={item.id} style={styles.itemCard}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemType}>{item.garmentType}</Text>
                <Text style={styles.itemPrice}>${item.totalPrice.toFixed(2)}</Text>
              </View>
              <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
              {item.notes && (
                <Text style={styles.itemNotes}>Notes: {item.notes}</Text>
              )}
            </View>
          ))
        )}
      </View>

      {/* Total */}
      <View style={styles.totalSection}>
        <Text style={styles.totalLabel}>Total: ${currentOrder.totalPrice.toFixed(2)}</Text>
        <Text style={styles.taxLabel}>
          Tax (10%): ${currentOrder.tax.toFixed(2)}
        </Text>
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
  orderId: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    padding: 16,
    backgroundColor: COLORS.surface,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: COLORS.text,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statusButtonText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
  },
  statusButtonTextActive: {
    color: COLORS.surface,
  },
  form: {
    marginTop: 12,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
  },
  garmentChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  garmentChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  garmentChipText: {
    color: COLORS.text,
    fontSize: 12,
  },
  garmentChipTextActive: {
    color: COLORS.surface,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: '600',
  },
  itemCard: {
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  itemQuantity: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  itemNotes: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  totalSection: {
    padding: 16,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  taxLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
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

