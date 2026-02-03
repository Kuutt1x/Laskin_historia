
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import Calculator from "./components/Calculator";
import History from "./components/History";

const Stack = createNativeStackNavigator();

export default function App() {
  const [history, setHistory] = useState([]);

  const addHistory = (text) => {
    setHistory((prev) => [
      { id: String(Date.now() + Math.random()), text },
      ...prev,
    ]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Calculator">
          {(props) => (
            <Calculator
              {...props}
              addHistory={addHistory}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="History">
          {() => <History history={history} />}
        </Stack.Screen>
      </Stack.Navigator>

      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
