import { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

import { addDeck, useStore } from "@/data/store";

// Accent colors for deck cards
const DECK_GRADIENTS: [string, string][] = [
  ["#667eea", "#764ba2"], // Purple blend
  ["#f093fb", "#f5576c"], // Pink coral
  ["#4facfe", "#00f2fe"], // Ocean blue
  ["#43e97b", "#38f9d7"], // Mint green
  ["#fa709a", "#fee140"], // Sunset
  ["#a8edea", "#fed6e3"], // Soft pastel
];

const DECK_ICONS = ["📖", "🎯", "🧠", "⚡", "🎓", "🔮", "💎", "🌟"];

export default function HomeScreen() {
  const router = useRouter();
  const decks = useStore((store) => store.decks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deckName, setDeckName] = useState("");
  const [inputFocused, setInputFocused] = useState(false);

  const canCreate = deckName.trim().length > 0;

  const stats = useMemo(() => {
    const cardCount = decks.reduce((sum, deck) => sum + deck.cards.length, 0);
    return { deckCount: decks.length, cardCount };
  }, [decks]);

  const handleCreate = () => {
    const name = deckName.trim();
    if (!name) return;
    const deck = addDeck(name);
    setDeckName("");
    setIsModalOpen(false);
    router.push(`/deck/${deck.id}`);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setDeckName("");
  };

  return (
    <View style={styles.container}>
      {/* Background gradient */}
      <LinearGradient
        colors={["#0a0a0f", "#12121a", "#0a0a0f"]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Decorative gradient orbs */}
      <View style={styles.orbContainer}>
        <LinearGradient
          colors={["rgba(102, 126, 234, 0.15)", "transparent"]}
          style={[styles.orb, styles.orbTopRight]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
        <LinearGradient
          colors={["rgba(79, 172, 254, 0.1)", "transparent"]}
          style={[styles.orb, styles.orbBottomLeft]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>

      <SafeAreaView style={styles.screen} edges={["top"]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={["#667eea", "#4facfe"]}
                style={styles.logoGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.logoIcon}>W</Text>
              </LinearGradient>
              <View>
                <Text style={styles.title}>WordGym</Text>
                <Text style={styles.tagline}>
                  Үг цээжлэх хамгийн хялбар арга
                </Text>
              </View>
            </View>

            {/* Stats Pills */}
            {decks.length > 0 && (
              <View style={styles.statsRow}>
                <View style={styles.statPill}>
                  <Text style={styles.statNumber}>{stats.deckCount}</Text>
                  <Text style={styles.statLabel}>Deck</Text>
                </View>
                <View style={[styles.statPill, styles.statPillAccent]}>
                  <Text style={[styles.statNumber, styles.statNumberAccent]}>
                    {stats.cardCount}
                  </Text>
                  <Text style={[styles.statLabel, styles.statLabelAccent]}>
                    Card
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Content */}
        {decks.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyVisual}>
              <LinearGradient
                colors={["rgba(102, 126, 234, 0.2)", "rgba(79, 172, 254, 0.1)"]}
                style={styles.emptyIconOuter}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.emptyIconInner}>
                  <Text style={styles.emptyIconText}>📚</Text>
                </View>
              </LinearGradient>
            </View>

            <Text style={styles.emptyTitle}>Анхны deck-ээ үүсгэ</Text>
            <Text style={styles.emptyDescription}>
              Үг цээжлэхийн тулд deck үүсгээд, card нэмээд, дасгал хийж эхэлнэ
              үү.
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.createButton,
                pressed && styles.createButtonPressed,
              ]}
              onPress={() => setIsModalOpen(true)}
            >
              <LinearGradient
                colors={["#667eea", "#4facfe"]}
                style={styles.createButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.createButtonIcon}>+</Text>
                <Text style={styles.createButtonText}>Deck үүсгэх</Text>
              </LinearGradient>
            </Pressable>

            {/* Feature hints */}
            <View style={styles.featureHints}>
              {[
                { icon: "✨", text: "Хурдан бүтээ" },
                { icon: "🔄", text: "Давтан сур" },
                { icon: "📊", text: "Явцаа хяна" },
              ].map((feature, index) => (
                <View key={index} style={styles.featureHint}>
                  <Text style={styles.featureIcon}>{feature.icon}</Text>
                  <Text style={styles.featureText}>{feature.text}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <FlatList
            data={decks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const gradientColors =
                DECK_GRADIENTS[index % DECK_GRADIENTS.length];
              const icon = DECK_ICONS[index % DECK_ICONS.length];

              return (
                <Pressable
                  style={({ pressed }) => [
                    styles.deckCard,
                    pressed && styles.deckCardPressed,
                  ]}
                  onPress={() => router.push(`/deck/${item.id}`)}
                  android_ripple={{ color: "rgba(255,255,255,0.05)" }}
                >
                  {/* Card accent line */}
                  <LinearGradient
                    colors={gradientColors}
                    style={styles.cardAccentLine}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  />

                  <View style={styles.deckCardContent}>
                    <View style={styles.deckCardLeft}>
                      <LinearGradient
                        colors={[
                          `${gradientColors[0]}30`,
                          `${gradientColors[1]}20`,
                        ]}
                        style={styles.deckIconContainer}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                      >
                        <Text style={styles.deckIcon}>{icon}</Text>
                      </LinearGradient>

                      <View style={styles.deckInfo}>
                        <Text style={styles.deckTitle} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <View style={styles.deckMetaRow}>
                          <Text style={styles.deckMeta}>
                            {item.cards.length}{" "}
                            {item.cards.length === 1 ? "card" : "cards"}
                          </Text>
                          {item.cards.length > 0 && (
                            <View style={styles.statusBadge}>
                              <View
                                style={[
                                  styles.statusDot,
                                  { backgroundColor: gradientColors[0] },
                                ]}
                              />
                              <Text style={styles.statusText}>Бэлэн</Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>

                    <View style={styles.chevronContainer}>
                      <Text style={styles.chevron}>→</Text>
                    </View>
                  </View>
                </Pressable>
              );
            }}
            ListHeaderComponent={
              <Text style={styles.sectionTitle}>Миний Deck-үүд</Text>
            }
          />
        )}

        {/* FAB */}
        {decks.length > 0 && (
          <Pressable
            style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
            onPress={() => setIsModalOpen(true)}
          >
            <LinearGradient
              colors={["#667eea", "#4facfe"]}
              style={styles.fabGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.fabText}>+</Text>
            </LinearGradient>
          </Pressable>
        )}

        {/* Modal */}
        <Modal
          animationType="fade"
          transparent
          visible={isModalOpen}
          onRequestClose={closeModal}
        >
          <Pressable style={styles.modalOverlay} onPress={closeModal}>
            <BlurView
              intensity={20}
              style={StyleSheet.absoluteFill}
              tint="dark"
            />
            <Pressable
              style={styles.modalCard}
              onPress={(e) => e.stopPropagation()}
            >
              {/* Modal accent */}
              <LinearGradient
                colors={["#667eea", "#4facfe"]}
                style={styles.modalAccent}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />

              <View style={styles.modalHeader}>
                <View style={styles.modalIconContainer}>
                  <Text style={styles.modalIcon}>✨</Text>
                </View>
                <Text style={styles.modalTitle}>Шинэ deck үүсгэх</Text>
                <Text style={styles.modalSubtitle}>
                  Deck-ийн нэрийг оруулна уу
                </Text>
              </View>

              <View
                style={[
                  styles.inputContainer,
                  inputFocused && styles.inputContainerFocused,
                ]}
              >
                <TextInput
                  value={deckName}
                  onChangeText={setDeckName}
                  placeholder="Жишээ: IELTS Vocabulary"
                  placeholderTextColor="#505060"
                  style={styles.input}
                  autoFocus
                  onSubmitEditing={handleCreate}
                  returnKeyType="done"
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                />
              </View>

              <View style={styles.modalActions}>
                <Pressable
                  style={({ pressed }) => [
                    styles.cancelButton,
                    pressed && styles.cancelButtonPressed,
                  ]}
                  onPress={closeModal}
                >
                  <Text style={styles.cancelButtonText}>Болих</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.submitButton,
                    !canCreate && styles.submitButtonDisabled,
                    pressed && canCreate && styles.submitButtonPressed,
                  ]}
                  onPress={handleCreate}
                  disabled={!canCreate}
                >
                  <LinearGradient
                    colors={
                      canCreate
                        ? ["#667eea", "#4facfe"]
                        : ["#2a2a35", "#2a2a35"]
                    }
                    style={styles.submitButtonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Text
                      style={[
                        styles.submitButtonText,
                        !canCreate && styles.submitButtonTextDisabled,
                      ]}
                    >
                      Үүсгэх
                    </Text>
                  </LinearGradient>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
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

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  headerContent: {
    gap: 16,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  logoGradient: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  logoIcon: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
  },
  title: {
    color: "#f5f5f7",
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  tagline: {
    color: "#6b6b78",
    fontSize: 13,
    fontWeight: "500",
    marginTop: 2,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.05)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  statPillAccent: {
    backgroundColor: "rgba(102, 126, 234, 0.15)",
    borderColor: "rgba(102, 126, 234, 0.3)",
  },
  statNumber: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  statNumberAccent: {
    color: "#8b9eff",
  },
  statLabel: {
    color: "#7a7a88",
    fontSize: 13,
    fontWeight: "500",
  },
  statLabelAccent: {
    color: "#8b9eff",
  },

  // Empty State
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  emptyVisual: {
    marginBottom: 8,
  },
  emptyIconOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyIconInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(10, 10, 15, 0.8)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  emptyIconText: {
    fontSize: 40,
  },
  emptyTitle: {
    color: "#f5f5f7",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  emptyDescription: {
    color: "#8a8a98",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 300,
  },
  createButton: {
    marginTop: 8,
    borderRadius: 16,
    overflow: "hidden",
  },
  createButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  createButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 16,
    gap: 8,
  },
  createButtonIcon: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "600",
  },
  createButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "700",
  },
  featureHints: {
    flexDirection: "row",
    gap: 24,
    marginTop: 40,
    opacity: 0.7,
  },
  featureHint: {
    alignItems: "center",
    gap: 6,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureText: {
    color: "#6b6b78",
    fontSize: 12,
    fontWeight: "500",
  },

  // List
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 120,
    gap: 12,
  },
  sectionTitle: {
    color: "#8a8a98",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },

  // Deck Card
  deckCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  deckCardPressed: {
    backgroundColor: "rgba(255,255,255,0.06)",
    transform: [{ scale: 0.98 }],
  },
  cardAccentLine: {
    position: "absolute",
    left: 0,
    top: 12,
    bottom: 12,
    width: 3,
    borderRadius: 2,
  },
  deckCardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    paddingLeft: 18,
  },
  deckCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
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
  deckInfo: {
    flex: 1,
    gap: 4,
  },
  deckTitle: {
    color: "#f5f5f7",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  deckMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  deckMeta: {
    color: "#6b6b78",
    fontSize: 14,
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    color: "#8b9eff",
    fontSize: 12,
    fontWeight: "600",
  },
  chevronContainer: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 10,
  },
  chevron: {
    color: "#6b6b78",
    fontSize: 16,
    fontWeight: "500",
  },

  // FAB
  fab: {
    position: "absolute",
    right: 20,
    bottom: 28,
    borderRadius: 28,
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  fabPressed: {
    transform: [{ scale: 0.92 }],
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  fabText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "400",
    marginTop: -2,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#16161d",
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  modalAccent: {
    height: 4,
  },
  modalHeader: {
    alignItems: "center",
    paddingTop: 28,
    paddingHorizontal: 24,
    gap: 8,
  },
  modalIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(102, 126, 234, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  modalIcon: {
    fontSize: 28,
  },
  modalTitle: {
    color: "#f5f5f7",
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  modalSubtitle: {
    color: "#7a7a88",
    fontSize: 15,
  },
  inputContainer: {
    marginHorizontal: 24,
    marginTop: 24,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.08)",
    backgroundColor: "rgba(0,0,0,0.3)",
    overflow: "hidden",
  },
  inputContainerFocused: {
    borderColor: "#667eea",
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: "#f5f5f7",
    fontSize: 16,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    padding: 24,
  },
  cancelButton: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  cancelButtonPressed: {
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  cancelButtonText: {
    color: "#a0a0b0",
    fontWeight: "600",
    fontSize: 15,
  },
  submitButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonPressed: {
    opacity: 0.85,
  },
  submitButtonGradient: {
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  submitButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  submitButtonTextDisabled: {
    color: "#606070",
  },
});
