import React from 'react'
import { Image, View, Text } from 'react-native'
import styles from "./NewsCart.style"

const NewsCart = ({ news }) => {
    return (
        <View style={styles.container}>

            <Image style={styles.image} source={{ uri: news.imageUrl }} />
            <View style={styles.inner_container}>
                <Text style={styles.title}>{news.title}</Text>
                <Text style={styles.description}>{news.description}</Text>
                <Text style={styles.author}>{news.author}</Text>

            </View>
        </View>
    )
}
export default NewsCart