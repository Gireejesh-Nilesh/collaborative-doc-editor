package com.coders.collab_doc_editor.dto;

import jakarta.validation.constraints.NotBlank;

public class DocumentCreateRequest {

    @NotBlank(message = "Document title cannot be blank")
    private String title;

    public DocumentCreateRequest() {}

    public DocumentCreateRequest(String title) {
        this.title = title;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
}