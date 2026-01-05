import { useEffect, useState } from "react";

export type Rating = "again" | "hard" | "good" | "easy";

export type Card = {
  id: string;
  word: string;
  translation: string;
  lastRating?: Rating;
  nextReviewLabel?: string;
};

export type Deck = {
  id: string;
  name: string;
  cards: Card[];
};

type StoreState = {
  decks: Deck[];
};

const state: StoreState = {
  decks: [],
};

const listeners = new Set<() => void>();

const notify = () => {
  for (const listener of listeners) {
    listener();
  }
};

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useStore<T>(selector: (store: StoreState) => T) {
  const [snapshot, setSnapshot] = useState(() => selector(state));

  useEffect(() => {
    return subscribe(() => setSnapshot(selector(state)));
  }, [selector]);

  return snapshot;
}

export function addDeck(name: string) {
  const deck: Deck = {
    id: `${Date.now()}`,
    name,
    cards: [],
  };

  state.decks = [deck, ...state.decks];
  notify();

  return deck;
}

export function addCard(deckId: string, word: string, translation: string) {
  const deck = state.decks.find((item) => item.id === deckId);
  if (!deck) {
    return null;
  }

  const card: Card = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    word,
    translation,
  };

  deck.cards = [card, ...deck.cards];
  notify();

  return card;
}

export function rateCard(deckId: string, cardId: string, rating: Rating) {
  const deck = state.decks.find((item) => item.id === deckId);
  if (!deck) {
    return null;
  }

  const card = deck.cards.find((item) => item.id === cardId);
  if (!card) {
    return null;
  }

  const nextReviewLabel =
    rating === "again"
      ? "1m"
      : rating === "hard"
      ? "8m"
      : rating === "good"
      ? "15m"
      : "3d";

  card.lastRating = rating;
  card.nextReviewLabel = nextReviewLabel;
  notify();

  return card;
}
