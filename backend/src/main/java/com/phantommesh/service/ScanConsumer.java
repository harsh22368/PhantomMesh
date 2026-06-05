package com.phantommesh.service;

import com.phantommesh.config.RabbitMQConfig;
import com.phantommesh.dto.ScanMessage;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class ScanConsumer {

    private final GitHubScanService gitHubScanService;

    public ScanConsumer(GitHubScanService gitHubScanService) {
        this.gitHubScanService = gitHubScanService;
    }

    @RabbitListener(queues = RabbitMQConfig.SCAN_QUEUE)
    public void consume(ScanMessage message) {

        System.out.println("SCAN JOB RECEIVED");

        gitHubScanService.scanRepository(
                message.getRepoUrl()
        );
    }
}