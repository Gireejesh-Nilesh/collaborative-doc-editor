package com.coders.collab_doc_editor.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coders.collab_doc_editor.dto.SampleResponse;
import com.coders.collab_doc_editor.service.SampleService;

@RestController
@RequestMapping("/api/sample")
public class SampleController {

    private final SampleService sampleService;

    // Constructor injection is cleaner and preferred over @Autowired
    public SampleController(SampleService sampleService) {
        this.sampleService = sampleService;
    }

    @GetMapping("/welcome")
    public ResponseEntity<SampleResponse> getWelcome(@RequestParam(required = false) String name) {
        SampleResponse response = sampleService.generateWelcomeMessage(name);
        return ResponseEntity.ok(response);
    }
}