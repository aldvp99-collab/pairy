import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { DRINK_COSTS } from '../constants/drinks';

export const MAX_DRINK_BALANCE = 9999;

export interface DrinkTransaction {
  id: number;
  title: string;
  amount: number;
  kind: 'spend' | 'charge' | 'lock' | 'refund' | 'expired';
  createdAt: string;
}

interface DrinkContextValue {
  balance: number;
  lockedDeposit: number;
  transactions: DrinkTransaction[];
  spend: (amount: number, title: string) => boolean;
  charge: (amount: number, title: string) => void;
  openDirectChat: (name: string) => boolean;
  settleDeposit: (result: 'completed' | 'compensated') => void;
  unlockedProfileIds: ReadonlySet<string>;
  unlockProfile: (profileId: string, name: string) => 'unlocked' | 'charged' | 'insufficient';
}

const DrinkContext = createContext<DrinkContextValue | null>(null);

export function DrinkProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(MAX_DRINK_BALANCE);
  const [lockedDeposit, setLockedDeposit] = useState(0);
  const [transactions, setTransactions] = useState<DrinkTransaction[]>([]);
  const [unlockedProfileIds, setUnlockedProfileIds] = useState<Set<string>>(
    () => new Set(),
  );

  const addTransaction = useCallback((
    title: string,
    amount: number,
    kind: DrinkTransaction['kind'],
  ) => {
    setTransactions(current => [
      {
        id: Date.now() + Math.random(),
        title,
        amount,
        kind,
        createdAt: '방금',
      },
      ...current,
    ]);
  }, []);

  const spend = useCallback((amount: number, title: string) => {
    if (balance < amount) return false;
    setBalance(current => current - amount);
    addTransaction(title, -amount, 'spend');
    return true;
  }, [addTransaction, balance]);

  const charge = useCallback((amount: number, title: string) => {
    const added = Math.min(amount, MAX_DRINK_BALANCE - balance);
    if (added <= 0) return;
    setBalance(current => Math.min(MAX_DRINK_BALANCE, current + amount));
    addTransaction(title, added, 'charge');
  }, [addTransaction, balance]);

  const openDirectChat = useCallback((name: string) => {
    if (balance < DRINK_COSTS.directChatOpen) return false;
    setBalance(current => current - DRINK_COSTS.directChatOpen);
    setLockedDeposit(current => current + DRINK_COSTS.mannerDeposit);
    addTransaction(
      `${name}님과 대화창 개설`,
      -(DRINK_COSTS.directChatOpen - DRINK_COSTS.mannerDeposit),
      'spend',
    );
    addTransaction('매너 보증금 잠금', -DRINK_COSTS.mannerDeposit, 'lock');
    return true;
  }, [addTransaction, balance]);

  const settleDeposit = useCallback((result: 'completed' | 'compensated') => {
    if (lockedDeposit < DRINK_COSTS.mannerDeposit) return;
    setLockedDeposit(current => current - DRINK_COSTS.mannerDeposit);
    if (result === 'completed') {
      addTransaction('정상 대화 완료 · 보증금 소멸', 0, 'expired');
      return;
    }
    setBalance(current =>
      Math.min(
        MAX_DRINK_BALANCE,
        current + DRINK_COSTS.directChatOpen + DRINK_COSTS.mannerDeposit,
      ),
    );
    addTransaction('대화창 개설 비용 환불', DRINK_COSTS.directChatOpen, 'refund');
    addTransaction(
      '상대방 매너 보증금 위로금',
      DRINK_COSTS.mannerDeposit,
      'refund',
    );
  }, [addTransaction, lockedDeposit]);

  const unlockProfile = useCallback(
    (profileId: string, name: string) => {
      if (unlockedProfileIds.has(profileId)) return 'unlocked' as const;
      if (balance < DRINK_COSTS.profileView) return 'insufficient' as const;
      setBalance(current => current - DRINK_COSTS.profileView);
      setUnlockedProfileIds(current => new Set(current).add(profileId));
      addTransaction(`${name}님 프로필 열람`, -DRINK_COSTS.profileView, 'spend');
      return 'charged' as const;
    },
    [addTransaction, balance, unlockedProfileIds],
  );

  const value = useMemo(
    () => ({
      balance,
      lockedDeposit,
      transactions,
      spend,
      charge,
      openDirectChat,
      settleDeposit,
      unlockedProfileIds,
      unlockProfile,
    }),
    [
      balance,
      charge,
      lockedDeposit,
      openDirectChat,
      settleDeposit,
      spend,
      transactions,
      unlockedProfileIds,
      unlockProfile,
    ],
  );

  return <DrinkContext.Provider value={value}>{children}</DrinkContext.Provider>;
}

export function useDrinks() {
  const context = useContext(DrinkContext);
  if (!context) throw new Error('useDrinks must be used within DrinkProvider');
  return context;
}
