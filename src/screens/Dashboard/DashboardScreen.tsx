import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {useAuthStore} from '../../store/authStore';
import {useOrderStore} from '../../store/orderStore';
import {COLORS} from '../../utils/constants';
import {format} from 'date-fns';

interface DashboardScreenProps {
  navigation: any;
}

export default function DashboardScreen({navigation}: DashboardScreenProps) {
  const user = useAuthStore(state => state.user);
  const {orders, isLoading, fetchOrders} = useOrderStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status !== 'Ready for Pickup').length,
    completed: orders.filter(o => o.status === 'Ready for Pickup').length,
    today: orders.filter(
      o => new Date(o.createdAt).toDateString() === new Date().toDateString(),
    ).length,
  };

  const StatCard = ({title, value, color}: any) => (
    <View style={[styles.statCard, {borderLeftColor: color}]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const QuickAction = ({icon, title, onPress, color}: any) => (
    <TouchableOpacity
      style={[styles.quickAction, {backgroundColor: color}]}
      onPress={onPress}>
      <Text style={styles.quickActionIcon}>{icon}</Text>
      <Text style={styles.quickActionText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Welcome back, {user?.name || 'Staff'}!
        </Text>
        <Text style={styles.date}>{format(new Date(), 'EEEE, MMMM d, yyyy')}</Text>
      </View>

      <View style={styles.statsContainer}>
        <StatCard title="Total Orders" value={stats.total} color={COLORS.primary} />
        <StatCard title="Pending" value={stats.pending} color={COLORS.warning} />
        <StatCard title="Completed" value={stats.completed} color={COLORS.success} />
        <StatCard title="Today" value={stats.today} color={COLORS.primary} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <QuickAction
            icon="📷"
            title="Scan QR"
            color={COLORS.primary}
            onPress={() => navigation.navigate('Scanner')}
          />
          <QuickAction
            icon="📦"
            title="Process Order"
            color={COLORS.success}
            onPress={() => navigation.navigate('Orders')}
          />
          <QuickAction
            icon="🔒"
            title="Lockers"
            color={COLORS.warning}
            onPress={() => navigation.navigate('Lockers')}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Orders</Text>
        {orders.slice(0, 5).map(order => (
          <TouchableOpacity
            key={order.id}
            style={styles.orderCard}
            onPress={() =>
              navigation.navigate('OrderDetail', {orderId: order.id})
            }>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>{order.id}</Text>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      order.status === 'Ready for Pickup'
                        ? COLORS.success
                        : COLORS.warning,
                  },
                ]}>
                <Text style={styles.statusText}>{order.status}</Text>
              </View>
            </View>
            <Text style={styles.customerName}>{order.customerName}</Text>
            <Text style={styles.orderType}>{order.orderType} Order</Text>
          </TouchableOpacity>
        ))}
        {orders.length === 0 && (
          <Text style={styles.emptyText}>No orders yet</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickAction: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: '600',
  },
  orderCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: COLORS.surface,
    fontSize: 10,
    fontWeight: '600',
  },
  customerName: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 4,
  },
  orderType: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    padding: 20,
  },
});

