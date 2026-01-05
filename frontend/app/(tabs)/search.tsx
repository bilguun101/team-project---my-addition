import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import EvilIcons from "@expo/vector-icons/EvilIcons";

type DeckCategory = {
  id: string;
  title: string;
  icon: string;
  deckCount: number;
  gradient: [string, string];
};

type PrebuiltDeck = {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  difficulty: "Анхан" | "Дунд" | "Ахисан";
  icon: string;
  gradient: [string, string];
  isPopular?: boolean;
};

const CATEGORIES: DeckCategory[] = [
  {
    id: "1",
    title: "Англи хэл",
    icon: "🇬🇧",
    deckCount: 24,
    gradient: ["#667eea", "#764ba2"],
  },
  {
    id: "2",
    title: "Япон хэл",
    icon: "🇯🇵",
    deckCount: 18,
    gradient: ["#f093fb", "#f5576c"],
  },
  {
    id: "3",
    title: "Солонгос хэл",
    icon: "🇰🇷",
    deckCount: 15,
    gradient: ["#4facfe", "#00f2fe"],
  },
  {
    id: "4",
    title: "Хятад хэл",
    icon: "🇨🇳",
    deckCount: 12,
    gradient: ["#fa709a", "#fee140"],
  },
];

const FEATURED_DECKS: PrebuiltDeck[] = [
  {
    id: "1",
    name: "IELTS Essential Words",
    description: "IELTS шалгалтад хамгийн их гардаг үгс",
    cardCount: 500,
    difficulty: "Дунд",
    icon: "📚",
    gradient: ["#667eea", "#764ba2"],
    isPopular: true,
  },
  {
    id: "2",
    name: "Daily English",
    description: "Өдөр тутмын хэрэгцээт үгс, хэллэгүүд",
    cardCount: 300,
    difficulty: "Анхан",
    icon: "💬",
    gradient: ["#43e97b", "#38f9d7"],
  },
  {
    id: "3",
    name: "Business English",
    description: "Бизнесийн англи хэлний үг хэллэг",
    cardCount: 250,
    difficulty: "Ахисан",
    icon: "💼",
    gradient: ["#4facfe", "#00f2fe"],
  },
  {
    id: "4",
    name: "TOPIK Vocabulary",
    description: "Солонгос хэлний түвшин тогтоох шалгалт",
    cardCount: 400,
    difficulty: "Дунд",
    icon: "🎯",
    gradient: ["#f093fb", "#f5576c"],
    isPopular: true,
  },
];

function CategoryCard({ category }: { category: DeckCategory }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.categoryCard,
        pressed && styles.categoryCardPressed,
      ]}
    >
      <LinearGradient
        colors={[`${category.gradient[0]}20`, `${category.gradient[1]}10`]}
        style={styles.categoryCardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.categoryIcon}>{category.icon}</Text>
        <Text style={styles.categoryTitle}>{category.title}</Text>
        <Text style={styles.categoryCount}>{category.deckCount} deck</Text>
      </LinearGradient>
    </Pressable>
  );
}

function DeckCard({ deck }: { deck: PrebuiltDeck }) {
  const difficultyColor =
    deck.difficulty === "Анхан"
      ? "#43e97b"
      : deck.difficulty === "Дунд"
      ? "#4facfe"
      : "#f5576c";

  return (
    <Pressable
      style={({ pressed }) => [
        styles.deckCard,
        pressed && styles.deckCardPressed,
      ]}
    >
      <LinearGradient
        colors={deck.gradient}
        style={styles.deckAccentLine}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      <View style={styles.deckCardContent}>
        <View style={styles.deckCardHeader}>
          <LinearGradient
            colors={[`${deck.gradient[0]}30`, `${deck.gradient[1]}20`]}
            style={styles.deckIconContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.deckIcon}>{deck.icon}</Text>
          </LinearGradient>

          {deck.isPopular && (
            <View style={styles.popularBadge}>
              <Text style={styles.popularBadgeText}>🔥 Түгээмэл</Text>
            </View>
          )}
        </View>

        <View style={styles.deckInfo}>
          <Text style={styles.deckName}>{deck.name}</Text>
          <Text style={styles.deckDescription} numberOfLines={2}>
            {deck.description}
          </Text>
        </View>

        <View style={styles.deckMeta}>
          <View style={styles.deckMetaItem}>
            <Text style={styles.deckMetaValue}>{deck.cardCount}</Text>
            <Text style={styles.deckMetaLabel}>card</Text>
          </View>

          <View
            style={[styles.difficultyBadge, { borderColor: difficultyColor }]}
          >
            <View
              style={[
                styles.difficultyDot,
                { backgroundColor: difficultyColor },
              ]}
            />
            <Text style={[styles.difficultyText, { color: difficultyColor }]}>
              {deck.difficulty}
            </Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
        >
          <LinearGradient
            colors={deck.gradient}
            style={styles.addButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.addButtonText}>+ Нэмэх</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </Pressable>
  );
}

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#0a0a0f", "#12121a", "#0a0a0f"]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <View style={styles.orbContainer}>
        <LinearGradient
          colors={["rgba(102, 126, 234, 0.12)", "transparent"]}
          style={[styles.orb, styles.orbTopRight]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
        <LinearGradient
          colors={["rgba(79, 172, 254, 0.08)", "transparent"]}
          style={[styles.orb, styles.orbBottomLeft]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>

      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.title}>Search</Text>
          <Text style={styles.subtitle}>Бэлэн deck-үүдээс сонгон нэмээрэй</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.searchContainer}>
            <View style={styles.searchInputWrapper}>
              <Text style={styles.searchIcon}>
                <EvilIcons name="search" size={24} color="#f5f5f7" />
              </Text>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Deck хайх..."
                placeholderTextColor="#505060"
                style={styles.searchInput}
                cursorColor="#f5f5f7"
                selectionColor="#f5f5f7"
                underlineColorAndroid="transparent"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ангилал</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesRow}
            >
              {CATEGORIES.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Онцлох Deck-үүд</Text>
              <Pressable>
                <Text style={styles.seeAllText}>Бүгдийг харах →</Text>
              </Pressable>
            </View>

            <View style={styles.decksGrid}>
              {FEATURED_DECKS.map((deck) => (
                <DeckCard key={deck.id} deck={deck} />
              ))}
            </View>
          </View>

          <View style={styles.comingSoon}>
            <LinearGradient
              colors={["rgba(102, 126, 234, 0.1)", "rgba(79, 172, 254, 0.05)"]}
              style={styles.comingSoonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.comingSoonIcon}>🚀</Text>
              <Text style={styles.comingSoonTitle}>Тун удахгүй</Text>
              <Text style={styles.comingSoonText}>
                Илүү олон хэл, сэдвүүдээр deck нэмэгдэх болно
              </Text>
            </LinearGradient>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0f",
  },
  orbContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  orb: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
  },
  orbTopRight: {
    top: -150,
    right: -150,
  },
  orbBottomLeft: {
    bottom: -100,
    left: -150,
  },
  screen: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  title: {
    color: "#f5f5f7",
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#6b6b78",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 14,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    color: "#f5f5f7",
    fontSize: 16,
  },

  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    color: "#8a8a98",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  seeAllText: {
    color: "#667eea",
    fontSize: 14,
    fontWeight: "600",
  },

  categoriesRow: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryCard: {
    borderRadius: 16,
    overflow: "hidden",
  },
  categoryCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
  categoryCardGradient: {
    width: 120,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  categoryTitle: {
    color: "#f5f5f7",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  categoryCount: {
    color: "#6b6b78",
    fontSize: 12,
    fontWeight: "500",
  },

  decksGrid: {
    paddingHorizontal: 16,
    gap: 14,
  },
  deckCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  deckCardPressed: {
    backgroundColor: "rgba(255,255,255,0.05)",
    transform: [{ scale: 0.98 }],
  },
  deckAccentLine: {
    position: "absolute",
    left: 0,
    top: 16,
    bottom: 16,
    width: 3,
    borderRadius: 2,
  },
  deckCardContent: {
    padding: 18,
    paddingLeft: 20,
  },
  deckCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  deckIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  deckIcon: {
    fontSize: 26,
  },
  popularBadge: {
    backgroundColor: "rgba(250, 112, 154, 0.15)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(250, 112, 154, 0.3)",
  },
  popularBadgeText: {
    color: "#fa709a",
    fontSize: 11,
    fontWeight: "600",
  },
  deckInfo: {
    marginBottom: 14,
  },
  deckName: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  deckDescription: {
    color: "#7a7a88",
    fontSize: 14,
    lineHeight: 20,
  },
  deckMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  deckMetaItem: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  deckMetaValue: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "700",
  },
  deckMetaLabel: {
    color: "#6b6b78",
    fontSize: 13,
    fontWeight: "500",
  },
  difficultyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  difficultyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
  },
  addButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  addButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  addButtonGradient: {
    paddingVertical: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  comingSoon: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: "hidden",
  },
  comingSoonGradient: {
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(102, 126, 234, 0.2)",
    borderRadius: 20,
  },
  comingSoonIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  comingSoonTitle: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  comingSoonText: {
    color: "#7a7a88",
    fontSize: 14,
    textAlign: "center",
  },
});
