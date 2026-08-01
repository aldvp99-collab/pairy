# 작업 04 — 드링크 지갑과 원장

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../08-wallet.md`
- 작업 00~03이 완료되어 있어야 한다.

## 모델과 migration

- `wallet`: member_id, available_balance, locked_balance, version
- `wallet_transaction`: type, amount, balances_after, reason, reference_type/id, operation, idempotency_key
- `deposit`: owner_id, chat_room_id(nullable), amount, status
- `purchase`: store, product_id, store_transaction_id, credited_amount, status
- idempotency와 store transaction unique, 잔액 non-negative check를 둔다.

## API와 메서드

- `GET /wallet`, `GET /wallet/transactions`
- `POST /wallet/purchases/verify`
- `GET /wallet/deposits`

```java
WalletView getWallet(MemberId id);
WalletTransaction spend(MemberId id, DrinkCost cost, Reference ref, IdempotencyKey key);
PurchaseResult verifyAndCreditPurchase(MemberId id, VerifyPurchaseCommand command, IdempotencyKey key);
DepositResult lockDeposit(MemberId id, int amount, Reference ref, IdempotencyKey key);
DepositResult settleDeposit(DepositId id, DepositSettlement settlement);
```

`PurchaseVerifier` port와 test fake를 만든다. 운영 검증 없이 충전하는 adapter는 만들지 않는다.

## 규칙과 오류

- 회원 생성 이벤트 또는 lazy create로 지갑을 정확히 하나 생성한다.
- 원장은 append-only, 최대 잔액 9,999, client 금액은 무시한다.
- 부족 `WALLET_INSUFFICIENT_BALANCE` 422, 중복 영수증은 최초 결과를 반환한다.
- 지갑 변경은 row lock 또는 version+재시도 중 하나로 일관되게 보호한다.
- 테스트용 임의 충전/정산 사용자 API는 금지한다.

## 필수 테스트와 완료 조건

- debit/credit/lock/settle과 경계값
- 동시 차감 시 음수 방지, 같은 key 1회 반영
- 구매 검증 실패 시 미충전, 영수증 재전송 중복 없음
- 원장과 snapshot 일치, cursor 거래 조회
- migration/OpenAPI/전체 테스트 통과

