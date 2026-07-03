package com.coders.collab_doc_editor.controller;

import com.coders.collab_doc_editor.dto.ChatMessageResponse;
import com.coders.collab_doc_editor.dto.DocumentMessage;
import com.coders.collab_doc_editor.dto.WebsocketChatPayload;
import com.coders.collab_doc_editor.service.ChatMessageService;

import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class WebSocketDocController {
	
	private final ChatMessageService chatMessageService;

    // Inject your chat message business layer via constructor injection
    public WebSocketDocController(ChatMessageService chatMessageService) {
        this.chatMessageService = chatMessageService;
    }

    // When a user sends a message to /app/document/{docId}/stream, 
    // it automatically broadcasts the results out to anyone listening on /topic/document/{docId}
    @MessageMapping("/document/{documentId}/stream")
    @SendTo("/topic/document/{documentId}")
    public DocumentMessage streamDocumentUpdates(
            @DestinationVariable Long documentId,
            @Payload DocumentMessage message) {
        
        // You can intercept typing tokens or parse character drops here if needed
        return message; 
    }
    
 // 2. NEW pipeline for chat conversations: Saves to MySQL AND broadcasts to everyone instantly
    @MessageMapping("/document/{documentId}/chat")
    @SendTo("/topic/document/{documentId}/chat-stream")
    public ChatMessageResponse handleLiveChatMessage(
            @DestinationVariable Long documentId,
            @Payload WebsocketChatPayload payload) {
        
        // Save the incoming websocket message straight into MySQL
        ChatMessageResponse savedMessage = chatMessageService.saveMessage(
                documentId, 
                payload.getSender(), 
                payload.getMessageText()
        );

        // Broadcast the fully saved entity (with its database ID and automatic timestamp)
        return savedMessage;
    }
}