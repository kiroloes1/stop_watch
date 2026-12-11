import { StyleSheet } from "react-native"


 
const SIZE = 265;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0d10",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#8a8f98",
    fontSize: 13,
    letterSpacing: 6,
    marginBottom: 28,
  },

  // Case
  crown: {
    position: "absolute",
    width: 14,
    height: 34,
    borderRadius: 3,
    backgroundColor: "#b8bcc4",
    right: (/* screen center offset */ 0) + 28,
    top: "50%",
    marginTop: -17,
    display: "none", // remove this line if you want a side crown (adjust 'right')
  },
  bezel: {
    width: SIZE + 24,
    height: SIZE + 24,
    borderRadius: (SIZE + 24) / 2,
    backgroundColor: "#c9ccd2",
    borderWidth: 4,
    borderColor: "#7d828b",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
  },

  // Dial
  dial: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: "#101419",
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  tickWrap: {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    alignItems: "center",
  },
  tick: {
    marginTop: 8,
    width: 2,
    height: 8,
    backgroundColor: "#5b616b",
    borderRadius: 1,
  },
  tickMajor: {
    width: 4,
    height: 18,
    backgroundColor: "#f2f2f2",
  },

  // Readout
  readout: {
    position: "absolute",
    top: SIZE * 0.58,
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#06080a",
    borderWidth: 1,
    borderColor: "#262b33",
  },
  time: {
    color: "#f2f2f2",
    fontSize: 34,
    fontWeight: "300",
    fontVariant: ["tabular-nums"],
    letterSpacing: 2,
  },
  subtitle: {
    color: "#6b717b",
    fontSize: 9,
    letterSpacing: 3,
    marginTop: 2,
  },

  // Hand
  handWrap: {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    alignItems: "center",
  },
  hand: {
    marginTop: SIZE * 0.1,
    width: 3,
    height: SIZE * 0.4,
    borderRadius: 2,
    backgroundColor: "#ff3b30",
  },
  pivot: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ff3b30",
    borderWidth: 3,
    borderColor: "#101419",
  },

  // Buttons
  buttonsContainer: {
    flexDirection: "row",
    gap: 18,
    marginTop: 40,
  },
  button: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#2a2f37",
    elevation: 6,
  },
  startButton: { backgroundColor: "#16351f" },
  pauseButton: { backgroundColor: "#3a2f10" },
  stopButton: { backgroundColor: "#3a1513" },
  activeButton: {
    borderColor: "#f2f2f2",
    transform: [{ scale: 0.95 }],
  },
  buttonText: {
    color: "#f2f2f2",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
});