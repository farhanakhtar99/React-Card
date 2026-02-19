import {
  Text,
  View,
  Image,
  Button,
  Pressable,
  Linking,
  StyleSheet,
} from "react-native";

function Card(props) {
  // const props={
  //   name:"T-shir",
  //   price="5000" ,
  //   image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcAUioMRqtwqMnztNK9CB98U35MmEMw4qVQg&s'
  // }

  return (
    <View style={styles.box}>
      <Image
        source={{ uri: `${props.image}` }}
        style={{ height: 150, width: 150, borderRadius: 75 }}
      ></Image>
      <Text style={{ fontSize: 18, fontStyle: "italic" }}>
        Name:{props.name}
      </Text>
      <Text style={{ fontSize: 18, fontStyle: "italic" }}>
        Price:{props.price}
      </Text>
      <Button title="BUY NOW"></Button>
      <Button title="ADDTOCART"></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 300,
    width: 250,
    backgroundColor: "rgb(64, 183, 206)",
    borderRadius: 30,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    margin: 30,
  },
});
export default Card;
