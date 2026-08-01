package com.pairy.backend.auth.domain;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

/**
 * 휴대폰 인증 요청의 저장과 제한·검증용 조회를 담당하는 Repository다.
 * 최종 만료·횟수 판단은 Entity와 Application Service가 수행한다.
 */
public interface PhoneVerificationRepository extends JpaRepository<PhoneVerification, UUID> {

    /**
     * 동일 전화번호와 목적의 가장 최근 요청을 찾아 재발송 대기시간을 확인한다.
     *
     * @param phoneHash 정규화 전화번호의 SHA-256 해시
     * @param purpose 인증 요청 목적
     * @return 최근 요청이 존재하면 해당 Entity
     */
    Optional<PhoneVerification> findFirstByPhoneHashAndPurposeOrderByCreatedAtDesc(
        String phoneHash,
        PhoneVerificationPurpose purpose
    );

    /**
     * 지정 시각 이후 동일 번호로 생성된 요청 수를 세어 일일 발송 제한을 검사한다.
     *
     * @param phoneHash 정규화 전화번호의 SHA-256 해시
     * @param createdAtFrom 집계를 시작할 UTC 시각
     * @return 해당 기간에 생성된 요청 수
     */
    long countByPhoneHashAndCreatedAtGreaterThanEqual(String phoneHash, Instant createdAtFrom);

    /**
     * 동시에 들어온 검증 요청이 시도 횟수나 완료 상태를 덮어쓰지 않도록 행 잠금으로 조회한다.
     *
     * @param id 휴대폰 인증 요청 UUID
     * @return 요청이 존재하면 잠금이 적용된 Entity
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select verification from PhoneVerification verification where verification.id = :id")
    Optional<PhoneVerification> findByIdForUpdate(@Param("id") UUID id);
}
