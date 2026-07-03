package com.coders.collab_doc_editor.dto;

import java.time.LocalDateTime;

public class ChatMessageResponse {
    private Long messageId;
    private String senderUsername;
    private String messageText;
    private LocalDateTime timestamp;

    public ChatMessageResponse() {}

    public ChatMessageResponse(Long messageId, String senderUsername, String messageText, LocalDateTime timestamp) {
        this.messageId = messageId;
        this.senderUsername = senderUsername;
        this.messageText = messageText;
        this.timestamp = timestamp;
    }

    public Long getMessageId() { return messageId; }
    public void setMessageId(Long messageId) { this.messageId = messageId; }

    public String getSenderUsername() { return senderUsername; }
    public void setSenderUsername(String senderUsername) { this.senderUsername = senderUsername; }

    public String getMessageText() { return messageText; }
    public void setMessageText(String messageText) { this.messageText = messageText; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}