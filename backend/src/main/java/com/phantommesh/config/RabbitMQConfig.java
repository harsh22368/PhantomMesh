package com.phantommesh.config;

import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    public static final String SCAN_QUEUE = "scan.queue";

    @Bean
    public Queue scanQueue() {
        return new Queue(SCAN_QUEUE);
    }
}