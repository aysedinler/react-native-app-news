import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import news_data from "./news_data.json"
import NewsCart from './src/components/NewsCart';
// import { Containers } from 'openai/resources.js';
import news_banner_data from "./news_banner_data.json"
function App() {
  const renderNews = ({ item }) => <NewsCart news={item} />
  return (
    <SafeAreaView style={styles.container}>
      <View>
<Text style={styles.header_text}>NEWS</Text>
        <FlatList
          ListHeaderComponent={() =>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {
                news_banner_data.map(bannerNews => <Image key={bannerNews.id} style={styles.banner_image} source={{ uri: bannerNews.imageUrl }} />)
              }
            </ScrollView>

          }
          keyExtractor={(item) => item.u_id.toString()}
          data={news_data}
          renderItem={renderNews}
        />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eceff1"
  },
  banner_image: {
    height: Dimensions.get("window").height / 5,
    width: Dimensions.get("window").width / 2,
  },
  header_text:{
    fontSize:50,
    fontWeight:"bold"
  },
})
export default App;




