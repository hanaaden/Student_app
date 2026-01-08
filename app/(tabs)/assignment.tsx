import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Type definition
type Assignment = {
  id: string;
  title: string;
  due: string;
  status: "Submitted" | "Not Submitted";
};

// 31 assignments
const ASSIGNMENTS: Assignment[] = [
  { id: "1", title: "Math Homework 1", due: "2026-01-01", status: "Submitted" },
  { id: "2", title: "Science Project 2", due: "2026-01-02", status: "Not Submitted" },
  { id: "3", title: "English Essay 3", due: "2026-01-03", status: "Submitted" },
  { id: "4", title: "History Assignment 4", due: "2026-01-04", status: "Not Submitted" },
  { id: "5", title: "Computer Lab 5", due: "2026-01-05", status: "Not Submitted" },
  { id: "6", title: "Math Homework 6", due: "2026-01-06", status: "Submitted" },
  { id: "7", title: "Science Project 7", due: "2026-01-07", status: "Not Submitted" },
  { id: "8", title: "English Essay 8", due: "2026-01-08", status: "Submitted" },
  { id: "9", title: "History Assignment 9", due: "2026-01-09", status: "Not Submitted" },
  { id: "10", title: "Computer Lab 10", due: "2026-01-10", status: "Not Submitted" },
  { id: "11", title: "Math Homework 11", due: "2026-01-11", status: "Submitted" },
  { id: "12", title: "Science Project 12", due: "2026-01-12", status: "Not Submitted" },
  { id: "13", title: "English Essay 13", due: "2026-01-13", status: "Submitted" },
  { id: "14", title: "History Assignment 14", due: "2026-01-14", status: "Not Submitted" },
  { id: "15", title: "Computer Lab 15", due: "2026-01-15", status: "Not Submitted" },
  { id: "16", title: "Math Homework 16", due: "2026-01-16", status: "Submitted" },
  { id: "17", title: "Science Project 17", due: "2026-01-17", status: "Not Submitted" },
  { id: "18", title: "English Essay 18", due: "2026-01-18", status: "Submitted" },
  { id: "19", title: "History Assignment 19", due: "2026-01-19", status: "Not Submitted" },
  { id: "20", title: "Computer Lab 20", due: "2026-01-20", status: "Not Submitted" },
  { id: "21", title: "Math Homework 21", due: "2026-01-21", status: "Submitted" },
  { id: "22", title: "Science Project 22", due: "2026-01-22", status: "Not Submitted" },
  { id: "23", title: "English Essay 23", due: "2026-01-23", status: "Submitted" },
  { id: "24", title: "History Assignment 24", due: "2026-01-24", status: "Not Submitted" },
  { id: "25", title: "Computer Lab 25", due: "2026-01-25", status: "Not Submitted" },
  { id: "26", title: "Math Homework 26", due: "2026-01-26", status: "Submitted" },
  { id: "27", title: "Science Project 27", due: "2026-01-27", status: "Not Submitted" },
  { id: "28", title: "English Essay 28", due: "2026-01-28", status: "Submitted" },
  { id: "29", title: "History Assignment 29", due: "2026-01-29", status: "Not Submitted" },
  { id: "30", title: "Computer Lab 30", due: "2026-01-30", status: "Not Submitted" },
  { id: "31", title: "Math Homework 31", due: "2026-01-31", status: "Submitted" },
];

export default function AssignmentsScreen() {
  const submitAssignment = (title: string) => {
    if (!title) return;
    Alert.alert("Submit Assignment", `You clicked submit for ${title}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assignments</Text>

      <FlatList<Assignment>
        data={ASSIGNMENTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.assignmentTitle}>{item.title}</Text>
            <Text style={styles.dueDate}>Due: {item.due}</Text>
            <Text
              style={[
                styles.status,
                item.status === "Submitted" ? styles.submitted : styles.notSubmitted,
              ]}
            >
              {item.status}
            </Text>

            {item.status === "Not Submitted" && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => submitAssignment(item.title)}
              >
                <LinearGradient
                  colors={["#4b7bec", "#3867d6"]}
                  style={styles.submitButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.submitButtonText}>Submit</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#eef2f7" },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  assignmentTitle: { fontSize: 18, fontWeight: "700", marginBottom: 6, color: "#1e1e2f" },
  dueDate: { fontSize: 14, color: "#666", marginBottom: 6 },
  status: { fontSize: 14, fontWeight: "600", marginBottom: 10 },
  submitted: { color: "green" },
  notSubmitted: { color: "red" },
  submitButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  submitButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
