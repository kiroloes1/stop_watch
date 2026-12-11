import { useEffect, useState } from "react"
import { Pressable, View,Text } from "react-native"
import {styles} from "../style/clockStyle"


export default function  StopWatch(){
    
    const [time,setTime]=useState<number>(0)
    const [pause,setPause]=useState(true)
    const [press,setPress]=useState<number>(0)


    useEffect(()=>{
        if(pause){
            return
        }
        const timer=setInterval(()=>{
            setTime(prev => prev + 1)
        },1000)

        return () => clearInterval(timer)

    },[pause])


    const handleStopTime=(id:number)=>{
        setPause(true)
        setTime(0)
        handlePressButton(id)
    }

    const handleStart=(id:number)=>{
        setPause(false)
        handlePressButton(id)
    }
     const handleEnd=(id:number)=>{
        setPause(true)
        handlePressButton(id)
    }

    

    const handlePressButton=(id:number)=>{
         if (![0, 1, 2, 3].includes(id)){
            setPress(0)
            return
         }
         setPress(id)
    }
    


const ticks = Array.from({ length: 60 }, (_, i) => i);

const mins = String(Math.floor(time / 60)).padStart(2, "0");
const secs = String(time % 60).padStart(2, "0");

return (
  <View style={styles.container}>
    <Text style={styles.title}>CHRONOGRAPH</Text>

    {/* Watch case */}
    <View style={styles.crown} />
    <View style={styles.bezel}>
      <View style={styles.dial}>
        {/* Tick marks */}
        {ticks.map((i) => {
          const major = i % 5 === 0;
          return (
            <View
              key={i}
              style={[styles.tickWrap, { transform: [{ rotate: `${i * 6}deg` }] }]}
            >
              <View style={[styles.tick, major && styles.tickMajor]} />
            </View>
          );
        })}

        {/* Digital readout */}
        <View style={styles.readout}>
          <Text style={styles.time}>
            {mins}:{secs}
          </Text>
          <Text style={styles.subtitle}>MIN : SEC</Text>
        </View>

        {/* Second hand */}
        <View
          style={[styles.handWrap, { transform: [{ rotate: `${(time % 60) * 6}deg` }] }]}
        >
          <View style={styles.hand} />
        </View>
        <View style={styles.pivot} />
      </View>
    </View>

    {/* Buttons */}
    <View style={styles.buttonsContainer}>
      <Pressable
        style={[styles.button, styles.startButton, press === 1 && styles.activeButton]}
        onPress={() => handleStart(1)}
      >
        <Text style={styles.buttonText}>START</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.pauseButton, press === 2 && styles.activeButton]}
        onPress={() => handleEnd(2)}
      >
        <Text style={styles.buttonText}>PAUSE</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.stopButton, press === 3 && styles.activeButton]}
        onPress={() => handleStopTime(3)}
      >
        <Text style={styles.buttonText}>STOP</Text>
      </Pressable>
    </View>
  </View>
);
}