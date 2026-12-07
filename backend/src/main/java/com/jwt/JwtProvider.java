package com.jwt;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Date;
import java.util.HexFormat;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtProvider {

	private final SecretKey key;
	private final long accessExpiration;
	private final long refreshExpiration;

	public JwtProvider(@Value("${app.jwt.secret}") String secret,
			@Value("${app.jwt.access-token-expiration}") long accessExpiration,
			@Value("${app.jwt.refresh-token-expiration}") long refreshExpiration) {

		this.key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
		this.accessExpiration = accessExpiration;
		this.refreshExpiration = refreshExpiration;
	}

	public String createAccessToken(String userId) {
		return createToken(userId, "access", accessExpiration);
	}

	public String createRefreshToken(String userId) {
		return createToken(userId, "refresh", refreshExpiration);
	}

	public String createToken(String userId, String type, long expiration) {
		Date now = new Date();
		Date expiration_date = new Date(now.getTime() + expiration);

		return Jwts.builder().subject(userId).claim("type", type).issuedAt(now).expiration(expiration_date)
				.signWith(key).compact();
	}
	
	public String getUserId(String token) {
		return validateToken(token).getSubject();
	}

	public Claims validateToken(String token) {
		return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
	}

	public boolean isAccessToken(String token) {
		return "access".equals(validateToken(token).get("type", String.class));
	}

	public boolean isRefreshToken(String token) {
		return "refresh".equals(validateToken(token).get("type", String.class));
	}

	public long getAccessExpiration() {
		return accessExpiration;
	}

	public long getRefreshExpiration() {
		return refreshExpiration;
	}

	public String hashToken(String token) {
		try {
			MessageDigest digest = MessageDigest.getInstance("SHA-256");

			byte[] hash = digest.digest(token.getBytes(StandardCharsets.UTF_8));

			return HexFormat.of().formatHex(hash);

		} catch (Exception e) {
			throw new IllegalStateException(e);
		}
	}
	
}
