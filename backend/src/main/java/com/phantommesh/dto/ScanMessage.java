package com.phantommesh.dto;

import java.io.Serializable;

public class ScanMessage implements Serializable {

    private static final long serialVersionUID = 1L;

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