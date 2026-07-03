package com.coders.collab_doc_editor.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.*;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // This is the initial connection URL the frontend client hits to connect
        registry.addEndpoint("/ws-connect")
                .setAllowedOriginPatterns("*"); // Allows frontend apps to talk to backend safely
//                .withSockJS(); // Fallback option if a user's browser doesn't fully support native WebSockets
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // 1. Inbound prefix filter: Destination paths where clients SEND messages to the backend
        registry.setApplicationDestinationPrefixes("/app");

        // 2. Outbound prefix filter: Clients SUBSCRIBE here to receive streamed updates from the backend
        registry.enableSimpleBroker("/topic");
    }
}