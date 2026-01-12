import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {useLockerStore} from '../../store/lockerStore';
import {Locker} from '../../types';
import {COLORS} from '../../utils/constants';

interface LockerListScreenProps {
  navigation: any;
}

export default function LockerListScreen({navigation}: LockerListScreenProps) {
  const {lockers, isLoading, fetchLockers} = useLockerStore();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    fetchLockers();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchLockers();
    setRefreshing(false);
  };

  const renderLockerItem = ({item}: {item: Locker}) => {
    const occupied = item.totalCompartments - item.availableCompartments;
    const occupancyRate = (occupied / item.totalCompartments) * 100;

    return (
      <TouchableOpacity
        style={styles.lockerCard}
        onPress={() => navigation.navigate('LockerDetail', {lockerId: item.id})}>
        <View style={styles.lockerHeader}>
          <Text style={styles.lockerId}>{item.id}</Text>
          <View
            style={[
              styles.occupancyBadge,
              {
                backgroundColor:
                  occupancyRate > 80
                    ? COLORS.error
                    : occupancyRate > 50
                    ? COLORS.warning
                    : COLORS.success,
              },
            ]}>
            <Text style={styles.occupancyText}>
              {item.availableCompartments}/{item.totalCompartments}
            </Text>
          </View>
        </View>
        <Text style={styles.location}>📍 {item.location}</Text>
        <View style={styles.stats}>
          <Text style={styles.statText}>
            Available: {item.availableCompartments}
          </Text>
          <Text style={styles.statText}>Occupied: {occupied}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Lockers</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => navigation.navigate('Scanner', {scanType: 'locker'})}>
            <Text style={styles.scanButtonText}>📷 Scan</Text>
          </TouchableOpacity>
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

      <FlatList
        data={lockers}
        renderItem={renderLockerItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No lockers found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  scanButtonText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '600',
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
  list: {
    padding: 16,
  },
  lockerCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  lockerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lockerId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  occupancyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  occupancyText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: '600',
  },
  location: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  stats: {
    flexDirection: 'row',
    gap: 16,
  },
  statText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

