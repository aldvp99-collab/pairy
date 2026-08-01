package com.pairy.backend.auth.infrastructure;

import com.pairy.backend.auth.application.PhoneDataProtector;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * 전화번호를 SHA-256으로 해시하고 AES-256-GCM으로 암복호화하는 구현체다.
 * 암호문에는 복호화에 필요한 무작위 IV를 함께 포함하며 인증 태그로 위변조를 검출한다.
 */
@Component
public class AesGcmPhoneDataProtector implements PhoneDataProtector {

    private static final String CIPHER_TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int IV_LENGTH_BYTES = 12;
    private static final int AUTH_TAG_LENGTH_BITS = 128;

    private final SecretKey phoneEncryptionKey;
    private final SecureRandom secureRandom = new SecureRandom();

    /** 전화번호 암복호화에 사용할 환경별 AES 키를 주입받는다. */
    public AesGcmPhoneDataProtector(@Qualifier("phoneEncryptionKey") SecretKey phoneEncryptionKey) {
        this.phoneEncryptionKey = phoneEncryptionKey;
    }

    /** 정규화 전화번호의 SHA-256 값을 소문자 16진수 문자열로 반환한다. */
    @Override
    public String hash(String normalizedPhone) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                .digest(normalizedPhone.getBytes(StandardCharsets.UTF_8));
            return java.util.HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is not supported", ex);
        }
    }

    /** 무작위 IV를 생성해 전화번호를 AES-GCM 암호문으로 변환한다. */
    @Override
    public String encrypt(String normalizedPhone) {
        byte[] iv = new byte[IV_LENGTH_BYTES];
        secureRandom.nextBytes(iv);

        try {
            Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
            cipher.init(Cipher.ENCRYPT_MODE, phoneEncryptionKey, new GCMParameterSpec(AUTH_TAG_LENGTH_BITS, iv));
            byte[] encrypted = cipher.doFinal(normalizedPhone.getBytes(StandardCharsets.UTF_8));
            byte[] payload = ByteBuffer.allocate(iv.length + encrypted.length)
                .put(iv)
                .put(encrypted)
                .array();
            return Base64.getEncoder().encodeToString(payload);
        } catch (GeneralSecurityException ex) {
            throw new IllegalStateException("phone encryption failed", ex);
        }
    }

    /** 암호문에 포함된 IV를 분리하고 AES-GCM 인증 태그를 검증해 전화번호를 복원한다. */
    @Override
    public String decrypt(String encryptedPhone) {
        byte[] payload = Base64.getDecoder().decode(encryptedPhone);
        if (payload.length <= IV_LENGTH_BYTES) {
            throw new IllegalArgumentException("invalid encrypted phone payload");
        }

        byte[] iv = java.util.Arrays.copyOfRange(payload, 0, IV_LENGTH_BYTES);
        byte[] encrypted = java.util.Arrays.copyOfRange(payload, IV_LENGTH_BYTES, payload.length);

        try {
            Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
            cipher.init(Cipher.DECRYPT_MODE, phoneEncryptionKey, new GCMParameterSpec(AUTH_TAG_LENGTH_BITS, iv));
            return new String(cipher.doFinal(encrypted), StandardCharsets.UTF_8);
        } catch (GeneralSecurityException ex) {
            throw new IllegalStateException("phone decryption failed", ex);
        }
    }
}
