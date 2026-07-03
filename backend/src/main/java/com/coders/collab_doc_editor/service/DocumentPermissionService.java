package com.coders.collab_doc_editor.service;

import com.coders.collab_doc_editor.dto.ShareDocumentRequest;
import com.coders.collab_doc_editor.model.Document;
import com.coders.collab_doc_editor.model.DocumentPermission;
import com.coders.collab_doc_editor.model.User;
import com.coders.collab_doc_editor.repository.DocumentPermissionRepository;
import com.coders.collab_doc_editor.repository.DocumentRepository;
import com.coders.collab_doc_editor.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class DocumentPermissionService {

    private final DocumentPermissionRepository permissionRepository;
    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;

    public DocumentPermissionService(DocumentPermissionRepository permissionRepository, 
                                     DocumentRepository documentRepository, 
                                     UserRepository userRepository) {
        this.permissionRepository = permissionRepository;
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public String shareDocument(Long documentId, ShareDocumentRequest request, String ownerUsername) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        if (!document.getOwner().getUsername().equals(ownerUsername)) {
            throw new RuntimeException("Unauthorized: Only the document owner can invite collaborators.");
        }

        User collaborator = userRepository.findByUsername(request.getCollaboratorIdentifier())
                .orElseGet(() -> userRepository.findByEmail(request.getCollaboratorIdentifier())
                .orElseThrow(() -> new RuntimeException("Collaborator user not found")));

        if (collaborator.getUsername().equals(ownerUsername)) {
            throw new RuntimeException("You cannot invite yourself as a collaborator.");
        }
        
        DocumentPermission permission = permissionRepository
                .findPermissionByDocIdAndUserId(documentId, collaborator.getUserId())
                .orElse(new DocumentPermission());

        permission.setDocument(document);
        permission.setUser(collaborator);
        permission.setRole(request.getRole().toUpperCase());

        if ("EDITOR".equalsIgnoreCase(request.getRole()) && request.getDurationInMinutes() != null) {
            // FIX: Using .plusMinutes() ensures native compilation in STS
            permission.setEditingExpiresAt(LocalDateTime.now().plusMinutes(request.getDurationInMinutes()));
        } else {
            permission.setEditingExpiresAt(null); 
        }

        permissionRepository.save(permission);
        return "Collaborator access set to " + permission.getRole() + " successfully.";
    }

    @Transactional
    public String checkAndGetUserRole(Long documentId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        if (document.getOwner().getUsername().equals(username)) {
            return "OWNER";
        }

        Optional<DocumentPermission> permissionOpt = permissionRepository
                .findPermissionByDocIdAndUserId(documentId, user.getUserId());

        if (permissionOpt.isEmpty()) {
            throw new RuntimeException("Access Denied: You do not have permission to view this document.");
        }

        DocumentPermission permission = permissionOpt.get();

        if ("EDITOR".equals(permission.getRole()) && permission.getEditingExpiresAt() != null) {
            if (LocalDateTime.now().isAfter(permission.getEditingExpiresAt())) {
                permission.setRole("VIEWER");
                permission.setEditingExpiresAt(null); // Clears out the timestamp column cleanly
                permissionRepository.save(permission);
                return "VIEWER";
            }
        }

        return permission.getRole();
    }
}