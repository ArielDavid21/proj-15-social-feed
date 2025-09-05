import { View, Text, FlatList, Image, StyleSheet } from "react-native";

const posts = [
  {
    id: "1",
    user: "Alice",
    content: "Just finished my morning run 🏃‍♀️ Feeling great!",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "2",
    user: "Bob",
    content: "Loving this new coffee shop ☕",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "3",
    user: "Charlie",
    content: "Exploring the mountains this weekend ⛰️",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "4",
    user: "Diana",
    content: "New painting I just finished 🎨",
    image: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "5",
    user: "Ethan",
    content: "Beach day with friends 🌊",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
  },
];

export default function SocialFeed() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌐 Social Media Feed</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.content}>{item.content}</Text>
            {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  user: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  content: { marginBottom: 10, fontSize: 14 },
  image: { width: "100%", height: 180, borderRadius: 8 },
});
