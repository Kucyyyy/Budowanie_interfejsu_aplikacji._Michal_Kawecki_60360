import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  StatusBar,
} from "react-native";

const CATEGORIES = ["Wszystkie", "Nauka", "Sport", "Muzyka", "Film"];

const INITIAL_EVENTS = [
  {
    id: "1",
    title: "Warsztaty AI",
    date: "18 maja 2026",
    category: "Nauka",
    location: "Katowice",
    favorite: false,
    badge: "Nowe",
  },
  {
    id: "2",
    title: "Maraton Miejski",
    date: "22 maja 2026",
    category: "Sport",
    location: "Kraków",
    favorite: true,
    badge: "Popularne",
  },
  {
    id: "3",
    title: "Festiwal Rockowy",
    date: "2 czerwca 2026",
    category: "Muzyka",
    location: "Warszawa",
    favorite: false,
    badge: "Popularne",
  },
  {
    id: "4",
    title: "Noc Filmowa",
    date: "7 czerwca 2026",
    category: "Film",
    location: "Wrocław",
    favorite: false,
    badge: "Nowe",
  },
  {
    id: "5",
    title: "Konferencja Kosmos",
    date: "10 czerwca 2026",
    category: "Nauka",
    location: "Gdańsk",
    favorite: true,
    badge: "Popularne",
  },
  {
    id: "6",
    title: "Turniej Siatkówki",
    date: "14 czerwca 2026",
    category: "Sport",
    location: "Poznań",
    favorite: false,
    badge: "Nowe",
  },
];

const lightTheme = {
  background: "#F4F7FB",
  card: "#FFFFFF",
  text: "#1E293B",
  secondary: "#64748B",
  primary: "#2563EB",
  border: "#DCE3F1",
  input: "#FFFFFF",
  badge: "#E0E7FF",
};

const darkTheme = {
  background: "#0F172A",
  card: "#1E293B",
  text: "#F8FAFC",
  secondary: "#CBD5E1",
  primary: "#60A5FA",
  border: "#334155",
  input: "#1E293B",
  badge: "#312E81",
};

function EventCard({
  title,
  date,
  category,
  location,
  favorite,
  badge,
  onToggleFavorite,
  theme,
}) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: theme.badge,
            },
          ]}
        >
          <Text style={[styles.badgeText, { color: theme.primary }]}>
            {badge}
          </Text>
        </View>
      </View>

      <Text style={[styles.cardInfo, { color: theme.secondary }]}>
        📅 {date}
      </Text>

      <Text style={[styles.cardInfo, { color: theme.secondary }]}>
        📍 {location}
      </Text>

      <View style={styles.cardFooter}>
        <View
          style={[
            styles.categoryTag,
            {
              backgroundColor: theme.primary,
            },
          ]}
        >
          <Text style={styles.categoryText}>{category}</Text>
        </View>

        <Pressable
          onPress={onToggleFavorite}
          style={({ pressed }) => [
            styles.favoriteButton,
            {
              backgroundColor: favorite ? "#F59E0B" : theme.border,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.favoriteText,
              {
                color: favorite ? "#FFFFFF" : theme.text,
              },
            ]}
          >
            {favorite ? "★ Ulubione" : "☆ Zapisz"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function App() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Wszystkie");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? darkTheme : lightTheme;

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch = event.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "Wszystkie" || event.category === selectedCategory;

      const matchesFavorites = !showFavoritesOnly || event.favorite;

      return matchesSearch && matchesCategory && matchesFavorites;
    });
  }, [events, search, selectedCategory, showFavoritesOnly]);

  const toggleFavorite = (id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, favorite: !event.favorite } : event
      )
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View>
                <Text style={[styles.title, { color: theme.text }]}>
                  Katalog wydarzeń
                </Text>

                <Text style={[styles.subtitle, { color: theme.secondary }]}>
                  Znajdź ciekawe wydarzenia w swojej okolicy.
                </Text>
              </View>

              <Pressable
                onPress={() => setDarkMode((prev) => !prev)}
                style={({ pressed }) => [
                  styles.themeButton,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <Text style={{ color: theme.text }}>
                  {darkMode ? "☀️" : "🌙"}
                </Text>
              </Pressable>
            </View>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Szukaj wydarzenia..."
              placeholderTextColor={theme.secondary}
              style={[
                styles.searchInput,
                {
                  backgroundColor: theme.input,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />

            <View style={styles.filterRow}>
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={({ pressed }) => [
                      styles.filterButton,
                      {
                        backgroundColor: isActive ? theme.primary : theme.card,
                        borderColor: theme.primary,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        {
                          color: isActive ? "#FFFFFF" : theme.primary,
                        },
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={() => setShowFavoritesOnly((prev) => !prev)}
              style={({ pressed }) => [
                styles.favoriteFilter,
                {
                  backgroundColor: showFavoritesOnly ? "#F59E0B" : theme.card,
                  borderColor: "#F59E0B",
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text
                style={{
                  color: showFavoritesOnly ? "#FFFFFF" : theme.text,
                  fontWeight: "600",
                }}
              >
                {showFavoritesOnly ? "★ Tylko ulubione" : "☆ Pokaż ulubione"}
              </Text>
            </Pressable>

            <Text style={[styles.resultsText, { color: theme.secondary }]}>
              Liczba wyników: {filteredEvents.length}
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <EventCard
            title={item.title}
            date={item.date}
            category={item.category}
            location={item.location}
            favorite={item.favorite}
            badge={item.badge}
            theme={theme}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.secondary }]}>
              Brak wydarzeń spełniających kryteria.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  listContent: {
    padding: 16,
    paddingBottom: 32,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 260,
  },

  themeButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },

  searchInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 16,
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 14,
  },

  filterButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
  },

  filterText: {
    fontWeight: "600",
  },

  favoriteFilter: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 18,
  },

  resultsText: {
    fontSize: 15,
    marginBottom: 16,
    fontWeight: "500",
  },

  card: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    flex: 1,
    marginRight: 12,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    fontWeight: "700",
    fontSize: 12,
  },

  cardInfo: {
    fontSize: 15,
    marginBottom: 6,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },

  categoryTag: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  categoryText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  favoriteButton: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  favoriteText: {
    fontWeight: "700",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
  },

  emptyText: {
    fontSize: 16,
  },
});
