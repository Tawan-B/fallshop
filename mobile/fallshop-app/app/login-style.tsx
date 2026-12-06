import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0c180e",
    paddingHorizontal: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontSize: 40,
    color: "#00ff66",
    fontFamily: "monospace",
    marginBottom: 40,
    textShadowColor: "#00ff66",
    textShadowRadius: 10,
    textAlign: "center",
    width: "100%",

  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#08120b",
    borderWidth: 2,
    borderColor: "#00ff66",
    borderRadius: 6,
    marginBottom: 25,
    paddingHorizontal: 15,
    color: "#00ff66",
    fontSize: 20,
    fontFamily: "monospace",
    textShadowColor: "#00ff66",
    textShadowRadius: 8,
  },

  touch: {
    width: "100%",
    height: 55,
    backgroundColor: "#00ff66",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    shadowColor: "#00ff66",
    shadowRadius: 20,
    shadowOpacity: 1,
  },

  touchText: {
    color: "#0c180e",
    fontSize: 24,
    fontFamily: "monospace",
    fontWeight: "bold",
  },
});
