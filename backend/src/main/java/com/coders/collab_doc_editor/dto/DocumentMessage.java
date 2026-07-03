package com.coders.collab_doc_editor.dto;

public class DocumentMessage {
    private String sender;
    private String content;
    private String type; // "TYPING", "CHAT", "JOIN", "LEAVE"

    public DocumentMessage() {}

    public DocumentMessage(String sender, String content, String type) {
        this.sender = sender;
        this.content = content;
        this.type = type;
    }

    public String getSender() { return sender; }
    public void setSender(String sender) { this.sender = sender; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}