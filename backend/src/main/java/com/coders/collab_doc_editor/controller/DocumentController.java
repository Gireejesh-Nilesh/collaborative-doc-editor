package com.coders.collab_doc_editor.controller;

import com.coders.collab_doc_editor.dto.ChatMessageResponse;
import com.coders.collab_doc_editor.dto.DocumentCreateRequest;
import com.coders.collab_doc_editor.dto.DocumentResponse;
import com.coders.collab_doc_editor.dto.ShareDocumentRequest;
import com.coders.collab_doc_editor.service.DocumentPermissionService;
import com.coders.collab_doc_editor.service.DocumentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;
    

 // FIX: Add ChatMessageService to the constructor parameter inputs
    public DocumentController(DocumentService documentService, 
                              DocumentPermissionService permissionService,
                              com.coders.collab_doc_editor.service.ChatMessageService chatMessageService) {
        this.documentService = documentService;
        this.permissionService = permissionService;
        this.chatMessageService = chatMessageService; // Assigns the service cleanly
    }

    @PostMapping("/create")
    public ResponseEntity<DocumentResponse> createDocument(
            @Valid @RequestBody DocumentCreateRequest request,
            @RequestHeader("X-User-Header") String username) {
        
        DocumentResponse response = documentService.createDocument(request, username);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/my-docs")
    public ResponseEntity<List<DocumentResponse>> getMyDocuments(
            @RequestHeader("X-User-Header") String username) {
            
        List<DocumentResponse> responseList = documentService.getDocumentsOwnedByUser(username);
        return ResponseEntity.ok(responseList);
    }
    
 // Add this field and update your controller constructor to inject DocumentPermissionService
    private final DocumentPermissionService permissionService;

    // Inside DocumentController class:
    @PostMapping("/{documentId}/share")
    public ResponseEntity<java.util.Map<String, String>> shareDocument(
            @PathVariable Long documentId,
            @Valid @RequestBody ShareDocumentRequest request,
            @RequestHeader("X-User-Header") String ownerUsername) {

        String message = permissionService.shareDocument(documentId, request, ownerUsername);
        
        java.util.Map<String, String> response = new java.util.HashMap<>();
        response.put("status", "SUCCESS");
        response.put("message", message);
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{documentId}")
    public ResponseEntity<?> openDocument(
            @PathVariable Long documentId,
            @RequestHeader("X-User-Header") String username) {
        try {
            // 1. Verify what role this user currently possesses (and clear expired slots)
            String userRole = permissionService.checkAndGetUserRole(documentId, username);
            
            // 2. Fetch document content
            DocumentResponse docDetails = documentService.getDocumentDetails(documentId);
            
            // 3. Package the document data alongside their active authorization role
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("document", docDetails);
            response.put("yourRole", userRole); // Tells frontend whether to activate edit mode or locking masks
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            java.util.Map<String, String> errorResponse = new java.util.HashMap<>();
            errorResponse.put("status", "DENIED");
            errorResponse.put("message", e.getMessage());
            return ResponseEntity.status(org.springframework.http.HttpStatus.FORBIDDEN).body(errorResponse);
        }
    }
    
 // 1. Remember to declare and add ChatMessageService as a parameter to your controller constructor!
    private final com.coders.collab_doc_editor.service.ChatMessageService chatMessageService;

    @GetMapping("/{documentId}/chat-history")
    public ResponseEntity<List<ChatMessageResponse>> getRoomChatHistory(
            @PathVariable Long documentId,
            @RequestHeader("X-User-Header") String username) {
        
        // First confirm they actually have valid viewer/editor/owner rights to look at this room
        permissionService.checkAndGetUserRole(documentId, username);
        
        List<ChatMessageResponse> history = chatMessageService.getChatHistory(documentId);
        return ResponseEntity.ok(history);
    }
}