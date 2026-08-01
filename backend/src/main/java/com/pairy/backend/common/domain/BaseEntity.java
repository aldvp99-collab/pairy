package com.pairy.backend.common.domain;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

/**
 * 모든 JPA 엔티티가 공통으로 상속하는 기반 클래스.
 * 생성/수정 시각을 자동으로 기록하고, UUID를 기본 키로 사용한다.
 */
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public abstract class BaseEntity {

    // Hibernate가 INSERT 전에 UUID를 생성한다. 한 번 저장된 후에는 변경할 수 없다.
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "uuid", updatable = false, nullable = false)
    private UUID id;

    // 엔티티가 처음 저장될 때 현재 시각(UTC)을 자동으로 기록한다. 이후 변경되지 않는다.
    @CreatedDate
    @Column(updatable = false, nullable = false)
    private Instant createdAt;

    // 엔티티가 수정될 때마다 현재 시각(UTC)으로 자동 갱신된다.
    @LastModifiedDate
    @Column(nullable = false)
    private Instant updatedAt;

    /** 외부에 공개되는 식별자. 내부 시퀀스 대신 UUID를 사용해 예측 불가능하게 만든다. */
    public UUID getId() { return id; }

    /** 레코드가 최초 생성된 시각(UTC). */
    public Instant getCreatedAt() { return createdAt; }

    /** 레코드가 마지막으로 수정된 시각(UTC). */
    public Instant getUpdatedAt() { return updatedAt; }

    /**
     * UUID가 같으면 동일 엔티티로 간주한다.
     * persist 전(id == null)인 인스턴스는 자기 자신과만 같다.
     */
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof BaseEntity other)) return false;
        return id != null && id.equals(other.id);
    }

    /**
     * 클래스 단위 상수 hashCode를 반환한다.
     * persist 전후로 hashCode가 바뀌지 않아야 Set·Map에서 안전하게 사용할 수 있다.
     * hashCode가 상수여도 equals 계약은 만족한다.
     */
    @Override
    public int hashCode() {
        return getClass().hashCode();
    }
}
