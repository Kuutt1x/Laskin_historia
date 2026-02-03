import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function Calculator({ navigation, addHistory }) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const toNumber = (s) => {
    const n = parseFloat((s || "").replace(",", "."));
    return Number.isNaN(n) ? 0 : n;
  };

  const calc = (op) => {
    const a = toNumber(num1);
    const b = toNumber(num2);

    const res = op === "+" ? a + b : a - b;

    setResult(res);
    addHistory(`${a} ${op} ${b} = ${res}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.result}>
        Result: {result === null ? "" : result}
      </Text>

      <TextInput
        style={styles.input}
        value={num1}
        onChangeText={setNum1}
        keyboardType="numeric"
        placeholder="0"
      />

      <TextInput
        style={styles.input}
        value={num2}
        onChangeText={setNum2}
        keyboardType="numeric"
        placeholder="0"
      />

      <View style={styles.row}>
        <Pressable
          style={styles.squareBtn}
          onPress={() => calc("+")}
        >
          <Text style={styles.squareBtnText}>+</Text>
        </Pressable>

        <Pressable
          style={styles.squareBtn}
          onPress={() => calc("-")}
        >
          <Text style={styles.squareBtnText}>-</Text>
        </Pressable>

        <Pressable
          style={styles.historyBtn}
          onPress={() => navigation.navigate("History")}
        >
          <Text style={styles.historyBtnText}>HISTORY</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  result: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    width: 200,
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    marginVertical: 4,
  },
  row: {
    flexDirection: "row",
    marginTop: 14,
    alignItems: "center",
  },
  squareBtn: {
    width: 44,
    height: 44,
    backgroundColor: "#1976D2",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  squareBtnText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
  historyBtn: {
    height: 44,
    backgroundColor: "#1976D2",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  historyBtnText: {
    color: "white",
    fontWeight: "700",
  },
});
