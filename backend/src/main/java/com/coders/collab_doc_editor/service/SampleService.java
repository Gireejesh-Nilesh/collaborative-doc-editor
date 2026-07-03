package com.coders.collab_doc_editor.service;

import org.springframework.stereotype.Service;

import com.coders.collab_doc_editor.dto.SampleResponse;

@Service
public class SampleService {

    public SampleResponse generateWelcomeMessage(String name) {
        String greeting = (name == null || name.trim().isEmpty()) 
                ? "Welcome to the Collaborative Documentation Platform backend!" 
                : "Hello, " + name + "! Welcome to the Collaborative Documentation Platform.";
                
        return new SampleResponse(
                "SUCCESS",
                greeting,
                System.currentTimeMillis()
        );
    }
}