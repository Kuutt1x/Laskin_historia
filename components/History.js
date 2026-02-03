import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
export default function History({ history }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>

      <FlatList
        style={styles.list}
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.text}</Text>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Ei laskuja vielä</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 24,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  list: {
    width: 260,
  },
  item: {
    textAlign: "center",
    paddingVertical: 3,
  },
  empty: {
    marginTop: 10,
    fontSize: 12,
    color: "#666",
  },
});
