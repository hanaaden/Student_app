// app/(tabs)/index.tsx
import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

const features = [
  {
    name: "Assignments",
    description: "View all assignments",
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
  },
  {
    name: "Fees",
    description: "Check student fees",
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
  },
  {
    name: "Attendance",
    description: "Track attendance",
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    name: "Students",
    description: "Student list & info",
    icon: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
  },
  {
    name: "Settings",
    description: "App settings",
    icon: "https://cdn-icons-png.flaticon.com/512/3524/3524659.png",
  },
];

export default function DashboardScreen() {
  const handlePress = (name: string) => {
    Alert.alert(`${name} pressed`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Dashboard</Text>
      <View style={styles.column}>
        {features.map((feature, index) => (
          <Animatable.View
            key={index}
            animation="fadeInLeft"
            delay={index * 150}
            style={styles.cardWrapper}
          >
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => handlePress(feature.name)}
            >
              <Image source={{ uri: feature.icon }} style={styles.icon} />
              <View style={styles.textWrapper}>
                <Text style={styles.cardTitle}>{feature.name}</Text>
                <Text style={styles.cardDescription}>{feature.description}</Text>
              </View>
            </TouchableOpacity>
          </Animatable.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#a29bfe",
    minHeight: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  column: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  cardWrapper: {
    width: "100%",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  icon: {
    width: 60,
    height: 60,
    marginRight: 16,
  },
  textWrapper: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: "#555",
  },
});