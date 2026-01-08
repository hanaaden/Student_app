import React from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Fee = {
  id: string;
  name: string;
  amount: number;
  status: "Paid" | "Not Paid";
  due: string;
};

// 31 fees static
const FEES: Fee[] = [
  { id: "1", name: "Tuition Fee 1", amount: 500, status: "Paid", due: "2026-01-01" },
  { id: "2", name: "Library Fee 2", amount: 50, status: "Not Paid", due: "2026-01-02" },
  { id: "3", name: "Lab Fee 3", amount: 100, status: "Paid", due: "2026-01-03" },
  { id: "4", name: "Sports Fee 4", amount: 30, status: "Not Paid", due: "2026-01-04" },
  { id: "5", name: "Exam Fee 5", amount: 200, status: "Not Paid", due: "2026-01-05" },
  { id: "6", name: "Tuition Fee 6", amount: 500, status: "Paid", due: "2026-01-06" },
  { id: "7", name: "Library Fee 7", amount: 50, status: "Not Paid", due: "2026-01-07" },
  { id: "8", name: "Lab Fee 8", amount: 100, status: "Paid", due: "2026-01-08" },
  { id: "9", name: "Sports Fee 9", amount: 30, status: "Not Paid", due: "2026-01-09" },
  { id: "10", name: "Exam Fee 10", amount: 200, status: "Not Paid", due: "2026-01-10" },
  { id: "11", name: "Tuition Fee 11", amount: 500, status: "Paid", due: "2026-01-11" },
  { id: "12", name: "Library Fee 12", amount: 50, status: "Not Paid", due: "2026-01-12" },
  { id: "13", name: "Lab Fee 13", amount: 100, status: "Paid", due: "2026-01-13" },
  { id: "14", name: "Sports Fee 14", amount: 30, status: "Not Paid", due: "2026-01-14" },
  { id: "15", name: "Exam Fee 15", amount: 200, status: "Not Paid", due: "2026-01-15" },
  { id: "16", name: "Tuition Fee 16", amount: 500, status: "Paid", due: "2026-01-16" },
  { id: "17", name: "Library Fee 17", amount: 50, status: "Not Paid", due: "2026-01-17" },
  { id: "18", name: "Lab Fee 18", amount: 100, status: "Paid", due: "2026-01-18" },
  { id: "19", name: "Sports Fee 19", amount: 30, status: "Not Paid", due: "2026-01-19" },
  { id: "20", name: "Exam Fee 20", amount: 200, status: "Not Paid", due: "2026-01-20" },
  { id: "21", name: "Tuition Fee 21", amount: 500, status: "Paid", due: "2026-01-21" },
  { id: "22", name: "Library Fee 22", amount: 50, status: "Not Paid", due: "2026-01-22" },
  { id: "23", name: "Lab Fee 23", amount: 100, status: "Paid", due: "2026-01-23" },
  { id: "24", name: "Sports Fee 24", amount: 30, status: "Not Paid", due: "2026-01-24" },
  { id: "25", name: "Exam Fee 25", amount: 200, status: "Not Paid", due: "2026-01-25" },
  { id: "26", name: "Tuition Fee 26", amount: 500, status: "Paid", due: "2026-01-26" },
  { id: "27", name: "Library Fee 27", amount: 50, status: "Not Paid", due: "2026-01-27" },
  { id: "28", name: "Lab Fee 28", amount: 100, status: "Paid", due: "2026-01-28" },
  { id: "29", name: "Sports Fee 29", amount: 30, status: "Not Paid", due: "2026-01-29" },
  { id: "30", name: "Exam Fee 30", amount: 200, status: "Not Paid", due: "2026-01-30" },
  { id: "31", name: "Tuition Fee 31", amount: 500, status: "Paid", due: "2026-01-31" },
];

export default function FeesScreen() {
  const payFee = (name: string, amount: number) => {
    if (!name) return;
    Alert.alert("Pay Fee", `You clicked pay for ${name} ($${amount})`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fees</Text>

      <FlatList<Fee>
        data={FEES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.feeName}>{item.name}</Text>
            <Text style={styles.amount}>Amount: ${item.amount}</Text>
            <Text style={[styles.status, item.status === "Paid" ? styles.paid : styles.notPaid]}>
              {item.status}
            </Text>
            <Text style={styles.dueDate}>Due: {item.due}</Text>

            {item.status === "Not Paid" ? (
              <TouchableOpacity
                style={styles.payButton}
                onPress={() => payFee(item.name, item.amount)}
              >
                <Text style={styles.payButtonText}>Pay Now</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6fb" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  feeName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  amount: { fontSize: 14, color: "#555", marginBottom: 4 },
  status: { fontSize: 14, fontWeight: "600", marginBottom: 8 },
  paid: { color: "green" },
  notPaid: { color: "red" },
  dueDate: { fontSize: 14, color: "#555", marginBottom: 8 },
  payButton: {
    backgroundColor: "#f39c12",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  payButtonText: { color: "#fff", fontWeight: "600" },
});