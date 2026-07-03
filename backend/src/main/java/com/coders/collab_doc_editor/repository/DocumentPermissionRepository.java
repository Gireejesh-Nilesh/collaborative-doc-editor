package com.coders.collab_doc_editor.repository;

import com.coders.collab_doc_editor.model.DocumentPermission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DocumentPermissionRepository extends JpaRepository<DocumentPermission, Long> {
	@Query("SELECT dp FROM DocumentPermission dp WHERE dp.document.document_id = :documentId AND dp.user.userId = :userId")
    Optional<DocumentPermission> findPermissionByDocIdAndUserId(
            @Param("documentId") Long documentId, 
            @Param("userId") Long userId);
}