package com.coders.collab_doc_editor.repository;

import com.coders.collab_doc_editor.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    
    // Explicitly pull the historical messages for a document sorted by timestamp order
    @Query("SELECT cm FROM ChatMessage cm WHERE cm.document.document_id = :documentId ORDER BY cm.timestamp ASC")
    List<ChatMessage> findChatHistoryByDocId(@Param("documentId") Long documentId);
}