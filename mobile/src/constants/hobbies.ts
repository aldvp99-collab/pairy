export interface Hobby {
  key: string;
  label: string;
  emoji: string;
}

export const HOBBIES: Hobby[] = [
  { key: 'anime', label: '애니메이션', emoji: '🎨' },
  { key: 'game', label: '게임', emoji: '🎮' },
  { key: 'baseball', label: '야구', emoji: '⚾' },
  { key: 'soccer', label: '축구', emoji: '⚽' },
  { key: 'bowling', label: '볼링', emoji: '🎳' },
  { key: 'badminton', label: '배드민턴', emoji: '🏸' },
  { key: 'running', label: '러닝', emoji: '🏃' },
  { key: 'hiking', label: '등산', emoji: '⛰️' },
  { key: 'drinking', label: '음주가무', emoji: '🎤' },
  { key: 'food', label: '맛집탐방', emoji: '🍜' },
  { key: 'dog', label: '애견', emoji: '🐶' },
  { key: 'bike', label: '바이크', emoji: '🏍️' },
];

export const HOBBY_LABELS: string[] = HOBBIES.map(hobby => hobby.label);
