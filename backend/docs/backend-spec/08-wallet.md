# 08. 드링크 지갑과 보증금

## 모델과 원칙

- `Wallet`: availableBalance, lockedBalance, version
- `WalletTransaction`: type, amount, balancesAfter, reason, reference, idempotencyKey
- `Deposit`: owner, chatRoom, amount, status
- `Purchase`: store, productId, storeTransactionId, amount, status

원장은 append-only이며 보정도 새 거래로 추가한다. 잔액은 음수가 될 수 없고 최대 9,999다.

## API

| Method | Path | 설명 |
|---|---|---|
| GET | `/wallet` | 사용 가능/잠금 잔액 |
| GET | `/wallet/transactions` | 거래 원장 |
| POST | `/wallet/purchases/verify` | Store 영수증 검증 후 충전 |
| GET | `/wallet/deposits` | 보증금 내역 |

정산 테스트 버튼은 일반 API로 만들지 않고 관리자 또는 내부 이벤트로 처리한다.

## Application Service

```java
WalletView getWallet(MemberId id);
SliceResult<WalletTransactionView> getTransactions(MemberId id, CursorPage page);
PurchaseResult verifyAndCreditPurchase(MemberId id, VerifyPurchaseCommand command, IdempotencyKey key);
WalletTransaction spend(MemberId id, DrinkCost cost, Reference ref, IdempotencyKey key);
DepositResult openDirectChatWithDeposit(MemberId id, ChatRoomId roomId, IdempotencyKey key);
DepositResult settleDeposit(DepositId id, DepositSettlement settlement);
```

## Wallet 도메인 메서드

```java
WalletTransaction debit(int amount, TransactionReason reason, Reference ref);
WalletTransaction credit(int amount, TransactionReason reason, Reference ref);
Deposit lock(int amount, ChatRoomId roomId);
WalletTransaction release(Deposit deposit);
WalletTransaction compensate(Deposit deposit, MemberId beneficiaryId);
```

## 서버 가격표

| 행위 | 비용 |
|---|---:|
| 추천 리롤 / 보이스 연장 | 3 |
| 프로필 열람 / 호감 / 그룹 입장 / 빠른 보이스 | 5 |
| 셀카 점수 | 9 |
| 1:1 대화 개설 | 25, 그중 보증금 5 |

## 동시성 규칙

- 지갑 row는 `@Version`과 제한 재시도 또는 `FOR UPDATE` 중 한 전략으로 보호한다.
- idempotency key에는 DB unique constraint를 둔다.
- 영수증의 `(store, storeTransactionId)`도 unique다.
- 차감과 대상 리소스 생성은 한 트랜잭션이며 실패하면 전부 rollback한다.

