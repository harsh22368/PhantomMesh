package com.phantommesh.service;

import com.phantommesh.config.RabbitMQConfig;
import com.phantommesh.dto.ScanMessage;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

@Service
public class ScanProducer {

    private final RabbitTemplate rabbitTemplate;

    public ScanProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendScanRequest(String repoUrl) {

        ScanMessage message = new ScanMessage(repoUrl);

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.SCAN_QUEUE,
                message
        );

        System.out.println("SCAN JOB SENT TO QUEUE");
    }
}