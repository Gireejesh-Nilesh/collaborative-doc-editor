package com.coders.collab_doc_editor.service;

import com.coders.collab_doc_editor.dto.ChatMessageResponse;
import com.coders.collab_doc_editor.model.ChatMessage;
import com.coders.collab_doc_editor.model.Document;
import com.coders.collab_doc_editor.model.User;
import com.coders.collab_doc_editor.repository.ChatMessageRepository;
import com.coders.collab_doc_editor.repository.DocumentRepository;
import com.coders.collab_doc_editor.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatMessageService {

    private final ChatMessageRepository chatMessageRepository;
    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;

    public ChatMessageService(ChatMessageRepository chatMessageRepository, 
                              DocumentRepository documentRepository, 
                              UserRepository userRepository) {
        this.chatMessageRepository = chatMessageRepository;
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
    }

    // Save a new incoming message to the database
    @Transactional
    public ChatMessageResponse saveMessage(Long documentId, String username, String messageText) {
        Document doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        User sender = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setDocument(doc);
        chatMessage.setSender(sender);
        chatMessage.setMessageText(messageText);

        ChatMessage savedMsg = chatMessageRepository.save(chatMessage);

        return new ChatMessageResponse(
                savedMsg.getMessageId(),
                savedMsg.getSender().getUsername(),
                savedMsg.getMessageText(),
                savedMsg.getTimestamp()
        );
    }

    // Pull back full thread history for when a user refreshes their document workspace
    @Transactional(readOnly = true)
    public List<ChatMessageResponse> getChatHistory(Long documentId) {
        return chatMessageRepository.findChatHistoryByDocId(documentId)
                .stream()
                .map(msg -> new ChatMessageResponse(
                        msg.getMessageId(),
                        msg.getSender().getUsername(),
                        msg.getMessageText(),
                        msg.getTimestamp()
                ))
                .collect(Collectors.toList());
    }
}