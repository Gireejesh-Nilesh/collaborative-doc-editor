package com.coders.collab_doc_editor.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.coders.collab_doc_editor.model.Document;

import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    // Finds documents owned by a specific user
    List<Document> findByOwnerUserId(Long ownerId);
}