import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import StopWatch from "./src/features/stop_watch/screen/stopWatchScreen";

export default function App() {
  return (
    <NavigationContainer> 
    
     <StopWatch/>
     
    </NavigationContainer>
  );
}