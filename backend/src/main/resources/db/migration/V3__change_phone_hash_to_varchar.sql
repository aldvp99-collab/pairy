-- PostgreSQL의 CHAR 타입은 내부적으로 bpchar와 공백 패딩을 사용한다.
-- Hibernate 7은 Java String 필드를 VARCHAR로 검증하므로 두 타입을 일치시키고,
-- SHA-256 16진수 해시의 고정 길이는 별도 CHECK 제약조건으로 보장한다.
ALTER TABLE phone_verification
    ALTER COLUMN phone_hash TYPE VARCHAR(64)
    USING BTRIM(phone_hash);

-- SHA-256 해시는 항상 소문자 16진수 64자리여야 한다.
ALTER TABLE phone_verification
    ADD CONSTRAINT ck_phone_verification_phone_hash
    CHECK (phone_hash ~ '^[0-9a-f]{64}$');

COMMENT ON COLUMN phone_verification.phone_hash IS
    '정규화 전화번호의 SHA-256 소문자 16진수 해시; 정확히 64자리';
