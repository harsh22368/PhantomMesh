package com.phantommesh.controller;

import com.phantommesh.entity.ApiEndpoint;
import com.phantommesh.service.GitHubScanService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {

    private final GitHubScanService gitHubScanService;

    public InventoryController(GitHubScanService gitHubScanService) {
        this.gitHubScanService = gitHubScanService;
    }

    @GetMapping
    public List<ApiEndpoint> getInventory() {

        return gitHubScanService.getAllApis();
    }
}