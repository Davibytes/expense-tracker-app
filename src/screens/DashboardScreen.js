import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme/colors";
import { getUser, logoutUser } from "../api/auth";

const categories = [
  { label: "Food", icon: "fast-food-outline", color: "#F97316" },
  { label: "Transport", icon: "car-outline", color: "#3B82F6" },
  { label: "Bills", icon: "receipt-outline", color: "#EF4444" },
  { label: "Shopping", icon: "bag-outline", color: "#8B5CF6" },
  { label: "Fun", icon: "game-controller-outline", color: "#10B981" },
];

const recentExpenses = [
  { title: "Groceries", category: "Food", date: "Today", icon: "fast-food-outline", color: "#F97316" },
  { title: "Taxi", category: "Transport", date: "Today", icon: "car-outline", color: "#3B82F6" },
  { title: "Netflix", category: "Fun", date: "Yesterday", icon: "game-controller-outline", color: "#10B981" },
  { title: "Electricity", category: "Bills", date: "Mar 7", icon: "receipt-outline", color: "#EF4444" },
];

export default function DashboardScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigation.replace("Login");
  };

  return (
    <View style={styles.bg}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning í±‹</Text>
          <Text style={styles.name}>{user?.name || "User"}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Spent This Month</Text>
          <Text style={styles.balanceAmount}>-- FCFA</Text>
          <View style={styles.balanceRow}>
            <View style={styles.balanceStat}>
              <Ionicons name="arrow-down-outline" size={13} color="#10B981" />
              <Text style={styles.balanceStatText}> Income</Text>
              <Text style={styles.balanceStatValue}>  -- FCFA</Text>
            </View>
            <View style={styles.balanceDivider} />
            <View style={styles.balanceStat}>
              <Ionicons name="arrow-up-outline" size={13} color="#EF4444" />
              <Text style={styles.balanceStatText}> Spent</Text>
              <Text style={styles.balanceStatValue}>  -- FCFA</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>By Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.lg }}>
          {categories.map((cat, i) => (
            <View key={i} style={styles.categoryCard}>
              <View style={[styles.categoryIcon, { backgroundColor: cat.color + "20" }]}>
                <Ionicons name={cat.icon} size={22} color={cat.color} />
              </View>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
              <Text style={styles.categoryAmount}>-- FCFA</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Expenses</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {recentExpenses.map((exp, i) => (
          <View key={i} style={styles.expenseItem}>
            <View style={[styles.expenseIcon, { backgroundColor: exp.color + "20" }]}>
              <Ionicons name={exp.icon} size={20} color={exp.color} />
            </View>
            <View style={styles.expenseInfo}>
              <Text style={styles.expenseTitle}>{exp.title}</Text>
              <Text style={styles.expenseCategory}>{exp.category} Â· {exp.date}</Text>
            </View>
            <Text style={styles.expenseAmount}>-- FCFA</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: spacing.lg, paddingTop: 56, paddingBottom: spacing.md },
  greeting: { fontSize: 13, color: colors.textMuted },
  name: { fontSize: 18, fontWeight: "700", color: colors.white, marginTop: 2 },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 100 },
  balanceCard: { backgroundColor: colors.primary, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
  balanceLabel: { fontSize: 13, color: "rgba(255,255,255,0.75)", marginBottom: 6 },
  balanceAmount: { fontSize: 32, fontWeight: "800", color: "#fff", marginBottom: spacing.lg },
  balanceRow: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(0,0,0,0.15)", borderRadius: radius.md, padding: spacing.sm },
  balanceStat: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  balanceStatText: { fontSize: 12, color: "rgba(255,255,255,0.85)" },
  balanceStatValue: { fontSize: 12, color: "#fff", fontWeight: "700" },
  balanceDivider: { width: 1, height: 20, backgroundColor: "rgba(255,255,255,0.3)" },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: colors.white, marginBottom: spacing.md },
  categoryCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginRight: spacing.sm, alignItems: "center", width: 100, borderWidth: 1, borderColor: colors.border },
  categoryIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", marginBottom: spacing.sm },
  categoryLabel: { fontSize: 12, color: colors.textMuted, marginBottom: 4 },
  categoryAmount: { fontSize: 11, fontWeight: "600", color: colors.white, textAlign: "center" },
  recentHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md },
  seeAll: { fontSize: 13, color: colors.primary, fontWeight: "600" },
  expenseItem: { flexDirection: "row", alignItems: "center", backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  expenseIcon: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", marginRight: spacing.md },
  expenseInfo: { flex: 1 },
  expenseTitle: { fontSize: 15, fontWeight: "600", color: colors.white },
  expenseCategory: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  expenseAmount: { fontSize: 14, fontWeight: "700", color: "#EF4444" },
  fab: { position: "absolute", bottom: 28, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
});