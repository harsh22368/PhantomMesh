package com.phantommesh.controller;

import com.phantommesh.dto.GitHubScanRequest;
import com.phantommesh.service.ScanProducer;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/github")
@CrossOrigin(origins = "*")
public class GitHubScanController {

    private final ScanProducer scanProducer;

    public GitHubScanController(ScanProducer scanProducer) {
        this.scanProducer = scanProducer;
    }

    @PostMapping("/scan")
    public String scanRepository(@RequestBody GitHubScanRequest request) {

        scanProducer.sendScanRequest(request.getRepoUrl());

        return "SCAN JOB QUEUED";
    }
}