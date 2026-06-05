package com.phantommesh.entity;



import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;

@Document(indexName = "api-endpoints")
public class ApiEndpointDocument {

    @Id
    private String id;

    private String endpoint;
    private String method;
    private String repository;
    private String status;
    private String riskLevel;

    public ApiEndpointDocument() {
    }

    public ApiEndpointDocument(
            String endpoint,
            String method,
            String repository,
            String status,
            String riskLevel
    ) {
        this.endpoint = endpoint;
        this.method = method;
        this.repository = repository;
        this.status = status;
        this.riskLevel = riskLevel;
    }

    public String getId() {
        return id;
    }

    public String getEndpoint() {
        return endpoint;
    }

    public String getMethod() {
        return method;
    }

    public String getRepository() {
        return repository;
    }

    public String getStatus() {
        return status;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setId(String id) {
        this.id = id;
    }

    public void setEndpoint(String endpoint) {
        this.endpoint = endpoint;
    }

    public void setMethod(String method) {
        this.method = method;
    }

    public void setRepository(String repository) {
        this.repository = repository;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }
}