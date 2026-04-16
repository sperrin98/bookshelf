import { Link } from "expo-router";
import { useState } from "react";
import {
    FlatList,
    Image,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { searchBooks } from "../../lib/books";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    try {
      setLoading(true);
      const results = await searchBooks(query);
      setBooks(results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search books</Text>

      <View style={styles.row}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search by title or author"
          style={styles.input}
        />
        <Pressable style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Go</Text>
        </Pressable>
      </View>

      {loading ? <Text>Loading...</Text> : null}

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const info = item.volumeInfo;
          const thumbnail = info.imageLinks?.thumbnail;

          return (
            <Link href={`/book/${item.id}`} asChild>
              <Pressable style={styles.card}>
                {thumbnail ? (
                  <Image source={{ uri: thumbnail }} style={styles.image} />
                ) : null}
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookTitle}>{info.title}</Text>
                  <Text style={styles.author}>
                    {info.authors?.join(", ") || "Unknown author"}
                  </Text>
                </View>
              </Pressable>
            </Link>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: "#111",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    alignItems: "center",
  },
  image: {
    width: 50,
    height: 75,
    borderRadius: 6,
    backgroundColor: "#eee",
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  author: {
    color: "#666",
    marginTop: 4,
  },
}); 