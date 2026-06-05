package com.phantommesh.dto;

public class ScanMessage {

    private String repoUrl;

    public ScanMessage() {
    }

    public ScanMessage(String repoUrl) {
        this.repoUrl = repoUrl;
    }

    public String getRepoUrl() {
        return repoUrl;
    }

    public void setRepoUrl(String repoUrl) {
        this.repoUrl = repoUrl;
    }
}