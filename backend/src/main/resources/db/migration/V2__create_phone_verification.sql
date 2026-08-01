-- 휴대폰 인증번호 발송·검증 요청을 저장한다.
-- 인증번호, 전화번호 원문은 저장하지 않고 각각 해시 또는 암호문만 보관한다.
CREATE TABLE phone_verification (
    -- 애플리케이션에서 생성하는 외부 노출용 UUID 식별자다.
    id UUID PRIMARY KEY,

    -- 가입, 아이디 복구, 비밀번호 재설정 중 어떤 인증인지 구분한다.
    purpose VARCHAR(32) NOT NULL,

    -- 번호별 재발송·일일 제한 조회에 사용하는 정규화 전화번호의 SHA-256 해시다.
    phone_hash CHAR(64) NOT NULL,

    -- SMS 발송 시에만 복호화하는 정규화 전화번호 암호문이다.
    phone_encrypted TEXT NOT NULL,

    -- 인증번호 원문 대신 저장하는 단방향 해시다.
    code_hash VARCHAR(255) NOT NULL,

    -- 인증번호가 유효한 마지막 시각이다. 모든 시간은 UTC Instant와 대응한다.
    expires_at TIMESTAMPTZ NOT NULL,

    -- 현재까지 실패한 검증 횟수와 요청별 최대 허용 횟수다.
    attempts INTEGER NOT NULL DEFAULT 0,
    max_attempts INTEGER NOT NULL DEFAULT 5,

    -- 검증 완료와 가입·복구 과정에서 일회성으로 소비된 시각이다.
    verified_at TIMESTAMPTZ,
    consumed_at TIMESTAMPTZ,

    -- 모든 Entity에 공통 적용하는 생성·수정 시각이다.
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,

    CONSTRAINT ck_phone_verification_purpose
        CHECK (purpose IN ('SIGN_UP', 'RECOVER_LOGIN_ID', 'RESET_PASSWORD')),
    CONSTRAINT ck_phone_verification_attempts
        CHECK (attempts >= 0 AND max_attempts > 0 AND attempts <= max_attempts),
    CONSTRAINT ck_phone_verification_expiration
        CHECK (expires_at > created_at),
    CONSTRAINT ck_phone_verification_consumption
        CHECK (consumed_at IS NULL OR verified_at IS NOT NULL)
);

-- 같은 번호와 목적의 최신 요청, 재발송 제한, 일일 발송 횟수를 빠르게 조회한다.
CREATE INDEX idx_phone_verification_phone_purpose_created
    ON phone_verification (phone_hash, purpose, created_at DESC);

COMMENT ON TABLE phone_verification IS
    '가입 및 계정 복구에 사용하는 휴대폰 인증 요청과 일회성 소비 상태';
COMMENT ON COLUMN phone_verification.phone_hash IS
    '정규화 전화번호의 SHA-256 해시; 제한 조회와 중복 판단에 사용';
COMMENT ON COLUMN phone_verification.phone_encrypted IS
    '정규화 전화번호 암호문; SMS 발송에 필요한 최소 기간만 보관';
COMMENT ON COLUMN phone_verification.code_hash IS
    '인증번호 원문을 저장하지 않기 위한 단방향 해시';
