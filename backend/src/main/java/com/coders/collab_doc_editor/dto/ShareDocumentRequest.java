package com.coders.collab_doc_editor.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ShareDocumentRequest {

    @NotBlank(message = "Collaborator username or email is required")
    private String collaboratorIdentifier;

    @NotBlank(message = "Role must be EDITOR or VIEWER")
    private String role; // "EDITOR" or "VIEWER"

    private Integer durationInMinutes; // Optional: Only required if role is EDITOR

    public ShareDocumentRequest() {}

    public ShareDocumentRequest(String collaboratorIdentifier, String role, Integer durationInMinutes) {
        this.collaboratorIdentifier = collaboratorIdentifier;
        this.role = role;
        this.durationInMinutes = durationInMinutes;
    }

    public String getCollaboratorIdentifier() { return collaboratorIdentifier; }
    public void setCollaboratorIdentifier(String collaboratorIdentifier) { this.collaboratorIdentifier = collaboratorIdentifier; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Integer getDurationInMinutes() { return durationInMinutes; }
    public void setDurationInMinutes(Integer durationInMinutes) { this.durationInMinutes = durationInMinutes; }
}