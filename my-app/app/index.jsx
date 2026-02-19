import {
  Text,
  View,
  Image,
  Button,
  Pressable,
  Linking,
  StyleSheet,
  ScrollView,
} from "react-native";
import Card from "./Card";

export default function Index() {
  return (
    <ScrollView style={styles.box}>
      <Card
        name="T-shirt"
        price="5000"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcAUioMRqtwqMnztNK9CB98U35MmEMw4qVQg&s"
      ></Card>
      <Card
        name="shoes"
        price="10000"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxFptb8AnhEWQOvcws0mt1FUZLIGL3Gv-v1w&s"
      ></Card>
      <Card
        name="shoes"
        price="10000"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxFptb8AnhEWQOvcws0mt1FUZLIGL3Gv-v1w&s"
      ></Card>
      <Card
        name="shoes"
        price="10000"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxFptb8AnhEWQOvcws0mt1FUZLIGL3Gv-v1w&s"
      ></Card>
      <Text style={styles.Text}>Hi, I am Farhan</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  box: {
    height: "100%",
    width: "100%",
    backgroundColor: "grey",
  },
  Text: {
    color: "black",
    fontSize: 40,
    fontStyle: "italic",
  },
});
