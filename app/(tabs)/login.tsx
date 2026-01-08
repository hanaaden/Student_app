import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import * as Animatable from "react-native-animatable";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <LinearGradient colors={["#4b7bec", "#a29bfe"]} style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Profile Header */}
        <Animatable.View animation="fadeInDown" duration={800} style={styles.header}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
        </Animatable.View>

        {/* Action Cards */}
        <Animatable.View animation="fadeInUp" duration={800} delay={200}>
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Ionicons name="school-outline" size={28} color="#6c5ce7" />
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.cardTitle}>My Courses</Text>
              <Text style={styles.cardSub}>View and manage your courses</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Ionicons name="wallet-outline" size={28} color="#6c5ce7" />
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.cardTitle}>Payments</Text>
              <Text style={styles.cardSub}>Check your fees and invoices</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Ionicons name="settings-outline" size={28} color="#6c5ce7" />
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.cardTitle}>Settings</Text>
              <Text style={styles.cardSub}>Account and preferences</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Ionicons name="log-out-outline" size={28} color="#6c5ce7" />
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.cardTitle}>Logout</Text>
              <Text style={styles.cardSub}>Sign out of your account</Text>
            </View>
          </TouchableOpacity>
        </Animatable.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", marginBottom: 30 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 24, fontWeight: "700", color: "#fff" },
  email: { fontSize: 16, color: "#dfe6e9", marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#2d3436" },
  cardSub: { fontSize: 14, color: "#636e72", marginTop: 2 },
});