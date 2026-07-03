package com.coders.collab_doc_editor.service;

import com.coders.collab_doc_editor.dto.DocumentCreateRequest;
import com.coders.collab_doc_editor.dto.DocumentResponse;
import com.coders.collab_doc_editor.model.Document;
import com.coders.collab_doc_editor.model.User;
import com.coders.collab_doc_editor.repository.DocumentRepository;
import com.coders.collab_doc_editor.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;

    public DocumentService(DocumentRepository documentRepository, UserRepository userRepository) {
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public DocumentResponse createDocument(DocumentCreateRequest request, String ownerUsername) {
        // 1. Find the logged-in user who is creating the document
        User owner = userRepository.findByUsername(ownerUsername)
                .orElseThrow(() -> new RuntimeException("User not found: " + ownerUsername));

        // 2. Instantiate and configure the new Document object using standard setters
        Document document = new Document();
        document.setTitle(request.getTitle());
        document.setContent(""); // Initializes empty document canvas
        document.setOwner(owner);

        // 3. Save it to MySQL
        Document savedDoc = documentRepository.save(document);

        // 4. Map the entity out to our clean response object
        return mapToResponse(savedDoc);
    }

    @Transactional(readOnly = true)
    public List<DocumentResponse> getDocumentsOwnedByUser(String username) {
        User owner = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
                
        return documentRepository.findByOwnerUserId(owner.getUserId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Helper method to safely pull values out of the JPA structure
    private DocumentResponse mapToResponse(Document doc) {
        DocumentResponse response = new DocumentResponse();
        response.setDocumentId(doc.getDocument_id());
        response.setTitle(doc.getTitle());
        response.setContent(doc.getContent());
        response.setOwnerId(doc.getOwner().getUserId());
        response.setOwnerUsername(doc.getOwner().getUsername());
        response.setCreatedAt(doc.getCreatedAt());
        response.setUpdatedAt(doc.getUpdatedAt());
        return response;
    }
    
    public DocumentResponse getDocumentDetails(Long documentId) {
        Document doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
        
        DocumentResponse response = new DocumentResponse();
        response.setDocumentId(doc.getDocument_id());
        response.setTitle(doc.getTitle());
        response.setContent(doc.getContent());
        response.setOwnerId(doc.getOwner().getUserId());
        response.setOwnerUsername(doc.getOwner().getUsername());
        response.setCreatedAt(doc.getCreatedAt());
        response.setUpdatedAt(doc.getUpdatedAt());
        return response;
    }
}