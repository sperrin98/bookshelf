import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text } from "react-native";
import { getBookById } from "../../lib/books";

export default function BookDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [book, setBook] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    getBookById(id).then(setBook).catch(console.error);
  }, [id]);

  if (!book) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const info = book.volumeInfo;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {info.imageLinks?.thumbnail ? (
        <Image source={{ uri: info.imageLinks.thumbnail }} style={styles.image} />
      ) : null}

      <Text style={styles.title}>{info.title}</Text>
      <Text style={styles.author}>{info.authors?.join(", ") || "Unknown author"}</Text>
      <Text style={styles.meta}>
        {info.publishedDate || "No date"} · {info.pageCount || "?"} pages
      </Text>

      <Text style={styles.heading}>Description</Text>
      <Text>{info.description || "No description available."}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  image: {
    width: 140,
    height: 210,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: "#eee",
    alignSelf: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  meta: {
    marginBottom: 20,
    color: "#666",
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
});