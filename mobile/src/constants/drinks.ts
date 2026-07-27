export const DRINK_COSTS = {
  newMatchRecommendation: 3,
  groupChatEntry: 5,
  hobbyVoiceTalk: 5,
  voiceTalkExtension: 3,
  selfieScoreRequest: 9,
  profileView: 5,
  hobbyShare: 5,
  likeSend: 5,
  quickVoiceMatch: 5,
  directChatOpen: 25,
  mannerDeposit: 5,
} as const;

export const DRINK_PACKS = [
  { price: '4,900원', total: 30, base: 30, bonus: 0 },
  { price: '9,900원', total: 65, base: 60, bonus: 5 },
  { price: '14,900원', total: 100, base: 90, bonus: 10 },
  { price: '49,900원', total: 330, base: 300, bonus: 30 },
  { price: '99,000원', total: 700, base: 600, bonus: 100 },
  { price: '199,000원', total: 1500, base: 1200, bonus: 300 },
] as const;

export const INSUFFICIENT_DRINK_NOTICE =
  '보유 드링크가 부족하면 충전 후 이용할 수 있어요.';

export const MANNER_DEPOSIT_NOTICE =
  '25개 중 5개는 매너 보증금으로 잠겨요. 대화가 정상적으로 끝나면 소멸하며, 상대방의 잠수·무성의로 환불되면 상대방에게서 5개를 차감해 위로금으로 지급해요.';
