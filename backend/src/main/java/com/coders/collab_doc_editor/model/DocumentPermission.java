package com.coders.collab_doc_editor.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.time.chrono.ChronoLocalDateTime;

@Entity
@Table(name = "document_permissions", uniqueConstraints = {
		@UniqueConstraint(columnNames = { "document_id", "user_id" }) })
public class DocumentPermission {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "permission_id")
	private Long permissionId;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "document_id", nullable = false)
	private Document document;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@Column(nullable = false, length = 20)
	private String role;

	@Column(name = "granted_at")
	private LocalDateTime grantedAt;

	@Column(name = "editing_expires_at")
	private LocalDateTime editingExpiresAt;

	@PrePersist
	protected void onCreate() {
		this.grantedAt = LocalDateTime.now();
	}

	public DocumentPermission() {
	}

	public DocumentPermission(Long permissionId, Document document, User user, String role, LocalDateTime grantedAt, LocalDateTime editingExpiresAt) {
		this.permissionId = permissionId;
		this.document = document;
		this.user = user;
		this.role = role;
		this.grantedAt = grantedAt;
		this.editingExpiresAt = editingExpiresAt;
	}

	// Getters and Setters
	public Long getPermissionId() {
		return permissionId;
	}

	public void setPermissionId(Long permissionId) {
		this.permissionId = permissionId;
	}

	public Document getDocument() {
		return document;
	}

	public void setDocument(Document document) {
		this.document = document;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
	}

	public LocalDateTime getGrantedAt() {
		return grantedAt;
	}

	public void setGrantedAt(LocalDateTime grantedAt) {
		this.grantedAt = grantedAt;
	}

	public void setEditingExpiresAt(LocalDateTime editingExpiresAt) {
		this.editingExpiresAt = editingExpiresAt;
	}

	public ChronoLocalDateTime<?> getEditingExpiresAt() {
		return this.editingExpiresAt;
	}
}