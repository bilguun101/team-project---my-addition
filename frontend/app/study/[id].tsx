import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { rateCard, useStore } from '@/data/store';

const ratingConfig = {
  again: { label: 'Again', time: '1m', color: '#d14a4a' },
  hard: { label: 'Hard', time: '8m', color: '#c78b2d' },
  good: { label: 'Good', time: '15m', color: '#3fa75b' },
  easy: { label: 'Easy', time: '3d', color: '#3b82f6' },
} as const;

export default function StudyScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const deckId = Array.isArray(params.id) ? params.id[0] : params.id;

  const deck = useStore(
    useCallback((store) => store.decks.find((item) => item.id === deckId) ?? null, [deckId])
  );
  const [showAnswer, setShowAnswer] = useState(false);
  const [message, setMessage] = useState('');

  const card = useMemo(() => deck?.cards[0] ?? null, [deck]);

  const handleRate = (rating: keyof typeof ratingConfig) => {
    if (!deck || !card) {
      return;
    }
    const updated = rateCard(deck.id, card.id, rating);
    const label = updated?.nextReviewLabel ?? ratingConfig[rating].time;
    setMessage(`Дараагийн давталт: ${label}`);
  };

  if (!deck || !card) {
    return (
      <SafeAreaView style={styles.screen}>
        <Text style={styles.title}>Дасгал хийх card алга байна.</Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Буцах</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
        <View style={styles.progressPill}>
          <Text style={styles.progressText}>0/1</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressLine} />

      <Pressable style={styles.card} onPress={() => setShowAnswer((prev) => !prev)}>
        <Text style={styles.cardWord}>{card.word}</Text>
        {showAnswer ? (
          <Text style={styles.cardTranslation}>{card.translation}</Text>
        ) : (
          <Text style={styles.cardHint}>Tap to show answer</Text>
        )}
      </Pressable>

      <View style={styles.actions}>
        {Object.entries(ratingConfig).map(([key, config]) => (
          <Pressable
            key={key}
            style={[styles.rateButton, { backgroundColor: config.color }]}
            onPress={() => handleRate(key as keyof typeof ratingConfig)}>
            <Text style={styles.rateLabel}>{config.label}</Text>
            <Text style={styles.rateTime}>{config.time}</Text>
          </Pressable>
        ))}
      </View>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0f0f10',
    paddingHorizontal: 18,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 12,
  },
  close: {
    color: '#f5f5f7',
    fontSize: 22,
  },
  progressPill: {
    backgroundColor: '#1f1f24',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  progressText: {
    color: '#c9c9cf',
    fontWeight: '600',
  },
  progressLine: {
    height: 3,
    backgroundColor: '#3fa75b',
    borderRadius: 2,
    marginBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#1b1b1f',
    borderRadius: 22,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  cardWord: {
    color: '#f5f5f7',
    fontSize: 28,
    fontWeight: '700',
  },
  cardTranslation: {
    color: '#c9c9cf',
    fontSize: 20,
  },
  cardHint: {
    color: '#6f7076',
    fontSize: 15,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 18,
  },
  rateButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  rateLabel: {
    color: '#0f0f10',
    fontWeight: '700',
    fontSize: 14,
  },
  rateTime: {
    color: '#0f0f10',
    fontSize: 12,
  },
  message: {
    color: '#9fa0a5',
    textAlign: 'center',
    marginTop: 12,
  },
  title: {
    color: '#f5f5f7',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#6ec1ff',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  primaryButtonText: {
    color: '#0f0f10',
    fontWeight: '700',
    fontSize: 16,
  },
});
