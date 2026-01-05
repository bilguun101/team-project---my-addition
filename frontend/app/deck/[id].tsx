import { useCallback, useState } from "react";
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
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

import { addCard, useStore } from "@/data/store";

export default function DeckScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const deckId = Array.isArray(params.id) ? params.id[0] : params.id;

  const deck = useStore(
    useCallback(
      (store) => store.decks.find((item) => item.id === deckId) ?? null,
      [deckId]
    )
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");

  const canAdd = word.trim().length > 0 && translation.trim().length > 0;

  const handleAdd = () => {
    if (!deckId || !canAdd) {
      return;
    }
    addCard(deckId, word.trim(), translation.trim());
    setWord("");
    setTranslation("");
    setIsModalOpen(false);
  };

  if (!deck) {
    return (
      <SafeAreaView style={styles.screen}>
        <Text style={styles.topTitle}>Deck олдсонгүй.</Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Буцах</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.topTitle}>{deck.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Deck-ийн товч мэдээлэл</Text>
        <Text style={styles.summaryCount}>{deck.cards.length} cards байна</Text>
        {deck.cards.length > 0 && (
          <Pressable
            style={styles.studyButton}
            onPress={() => router.push(`/study/${deck.id}`)}
          >
            <Text style={styles.studyButtonText}>Study cards</Text>
          </Pressable>
        )}
      </View>

      {deck.cards.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.question}>Card нэмэх үү?</Text>
          <Text style={styles.helperText}>
            Эхний үгээ нэмээд дасгалаа эхлүүлнэ.
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => setIsModalOpen(true)}
          >
            <Text style={styles.primaryButtonText}>Add card</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={deck.cards}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <Text style={styles.listHeader}>Cards in deck</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.cardRow}>
              <Text style={styles.cardWord}>{item.word}</Text>
              <Text style={styles.cardTranslation}>{item.translation}</Text>
            </View>
          )}
        />
      )}

      <Pressable style={styles.addButton} onPress={() => setIsModalOpen(true)}>
        <Text style={styles.addButtonText}>Add cards</Text>
      </Pressable>

      <Modal animationType="fade" transparent visible={isModalOpen}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Card нэмэх</Text>
            <TextInput
              value={word}
              onChangeText={setWord}
              placeholder="Үг"
              placeholderTextColor="#6f7076"
              style={styles.input}
            />
            <TextInput
              value={translation}
              onChangeText={setTranslation}
              placeholder="Орчуулга"
              placeholderTextColor="#6f7076"
              style={styles.input}
            />
            <View style={styles.modalActions}>
              <Pressable
                style={styles.ghostButton}
                onPress={() => setIsModalOpen(false)}
              >
                <Text style={styles.ghostButtonText}>Болих</Text>
              </Pressable>
              <Pressable
                style={[
                  styles.primaryButton,
                  !canAdd && styles.primaryButtonDisabled,
                ]}
                onPress={handleAdd}
                disabled={!canAdd}
              >
                <Text style={styles.primaryButtonText}>Нэмэх</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0f0f10",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  back: {
    color: "#f5f5f7",
    fontSize: 22,
  },
  topTitle: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "600",
  },
  summaryCard: {
    marginHorizontal: 16,
    backgroundColor: "#1a1a1d",
    borderRadius: 18,
    padding: 18,
    gap: 6,
  },
  summaryTitle: {
    color: "#9fa0a5",
    fontSize: 13,
  },
  summaryCount: {
    color: "#f5f5f7",
    fontSize: 22,
    fontWeight: "700",
  },
  studyButton: {
    marginTop: 12,
    backgroundColor: "#6ec1ff",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  studyButtonText: {
    color: "#0f0f10",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 14,
  },
  question: {
    color: "#f5f5f7",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  helperText: {
    color: "#a1a2a8",
    textAlign: "center",
    fontSize: 15,
  },
  primaryButton: {
    backgroundColor: "#6ec1ff",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: "#0f0f10",
    fontWeight: "700",
    fontSize: 16,
  },
  listContent: {
    padding: 16,
    gap: 12,
    paddingBottom: 140,
  },
  listHeader: {
    color: "#9fa0a5",
    fontSize: 13,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  cardRow: {
    backgroundColor: "#1b1b1f",
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  cardWord: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "600",
  },
  cardTranslation: {
    color: "#9fa0a5",
    fontSize: 14,
  },
  addButton: {
    position: "absolute",
    alignSelf: "center",
    bottom: 28,
    backgroundColor: "#f5f5f7",
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 20,
  },
  addButtonText: {
    color: "#0f0f10",
    fontWeight: "700",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    backgroundColor: "#1b1b1f",
    borderRadius: 18,
    padding: 20,
    gap: 12,
  },
  modalTitle: {
    color: "#f5f5f7",
    fontSize: 20,
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#111114",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#f5f5f7",
    fontSize: 16,
  },
  modalActions: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
  ghostButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#2b2b31",
  },
  ghostButtonText: {
    color: "#d2d3d8",
    fontWeight: "600",
  },
});
