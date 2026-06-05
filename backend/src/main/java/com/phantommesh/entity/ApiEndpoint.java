package com.phantommesh.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ApiEndpoint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String endpoint;

    private String method;

    private String repository;

    private String status;

    private String riskLevel;
}