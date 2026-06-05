package com.phantommesh.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

import org.eclipse.jgit.api.Git;
import org.springframework.stereotype.Service;

import com.phantommesh.entity.ApiEndpoint;
import com.phantommesh.repository.ApiEndpointRepository;

import com.phantommesh.repository.ApiEndpointElasticRepository;
import com.phantommesh.entity.ApiEndpointDocument;



import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import java.io.File;

@Service
public class GitHubScanService {

    private final ApiEndpointRepository apiEndpointRepository;
    private final ApiEndpointElasticRepository elasticRepository;

    public GitHubScanService(
            ApiEndpointRepository apiEndpointRepository,
            ApiEndpointElasticRepository elasticRepository
    ) {
        this.apiEndpointRepository = apiEndpointRepository;
        this.elasticRepository = elasticRepository;
    }

    @Transactional
    public String scanRepository(String repoUrl) {

        String repositoryName = extractRepositoryName(repoUrl);

        apiEndpointRepository.deleteByRepository(repositoryName);

        try {

            String projectPath = "repos/repo-" + System.currentTimeMillis();

            File repoDir = new File(projectPath);

            // Delete old repo if exists


            // Clone repository
            Git.cloneRepository()
                    .setURI(repoUrl)
                    .setDirectory(repoDir)
                    .call();

            System.out.println("Repository cloned successfully!");
            scanJavaFiles(projectPath, repositoryName);

            return "Repository cloned successfully";

        } catch (Exception e) {
            e.printStackTrace();
            return e.getMessage();
        }
    }

    public List<ApiEndpoint> getAllApis() {

        return apiEndpointRepository.findAll();
    }

    private void deleteDirectory(File file) {

        File[] contents = file.listFiles();

        if (contents != null) {
            for (File f : contents) {
                deleteDirectory(f);
            }
        }

        if (!file.delete()) {
            System.out.println("Failed to delete: " + file.getAbsolutePath());
        }
    }
    private void scanJavaFiles(String repoPath, String repositoryName) {

        try (Stream<Path> paths = Files.walk(Path.of(repoPath))) {

            paths
                    .filter(Files::isRegularFile)
                    .filter(path -> path.toString().endsWith(".java"))
                    .forEach(path -> extractApiEndpoints(path, repositoryName));

        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    private void extractApiEndpoints(Path filePath, String repositoryName) {

        try {

            String content = Files.readString(filePath);

            extractMappings(content, "@GetMapping", "GET", repositoryName);
            extractMappings(content, "@PostMapping", "POST", repositoryName);
            extractMappings(content, "@PutMapping", "PUT", repositoryName);
            extractMappings(content, "@DeleteMapping", "DELETE", repositoryName);
            extractMappings(content, "@RequestMapping", "REQUEST", repositoryName);

        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    private void extractMappings(String content, String annotation, String method, String repositoryName) {

        String[] lines = content.split("\n");

        for (String line : lines) {

            line = line.trim();

            if (line.startsWith(annotation)) {

                String endpoint = extractEndpoint(line);

                System.out.println(method + " -> " + endpoint);

                ApiEndpoint api = new ApiEndpoint();

                api.setMethod(method);
                api.setEndpoint(endpoint);
                api.setRepository(repositoryName);
                String status = classifyApi(endpoint, line);

                api.setStatus(status);

                String risk = calculateRisk(endpoint, method);

                api.setRiskLevel(risk);

                System.out.println("GPT TEST 123");

                apiEndpointRepository.save(api);

                ApiEndpointDocument document = new ApiEndpointDocument(
                        api.getEndpoint(),
                        api.getMethod(),
                        api.getRepository(),
                        api.getStatus(),
                        api.getRiskLevel()
                );

                System.out.println("SAVING TO ELASTICSEARCH: " + api.getEndpoint());

                elasticRepository.save(document);

                System.out.println("ELASTICSEARCH SAVE SUCCESS");

            }
        }
    }

    private String classifyApi(String endpoint, String line) {

        if (endpoint.equals("UNKNOWN")) {
            return "SHADOW";
        }

        if (line.contains("@Deprecated")) {
            return "DEPRECATED";
        }

        long duplicateCount = apiEndpointRepository
                .findAll()
                .stream()
                .filter(api ->
                        api.getEndpoint().equals(endpoint))
                .count();

        if (duplicateCount > 2) {
            return "ZOMBIE";
        }

        return "ACTIVE";
    }

    private String calculateRisk(String endpoint, String method) {

        if (endpoint.equalsIgnoreCase("UNKNOWN")) {
            return "CRITICAL";
        }

        endpoint = endpoint.toLowerCase();

        if (method.equals("DELETE")) {
            return "HIGH";
        }

        if (endpoint.contains("admin")) {
            return "HIGH";
        }

        if (endpoint.contains("auth")) {
            return "MEDIUM";
        }

        if (endpoint.contains("login")) {
            return "MEDIUM";
        }

        return "LOW";
    }

    private String extractEndpoint(String line) {

        int start = line.indexOf("(\"");

        int end = line.indexOf("\")");

        if (start != -1 && end != -1) {

            return line.substring(start + 2, end);
        }

        return "UNKNOWN";
    }



    private String extractRepositoryName(String repoUrl) {

        String repoName = repoUrl.substring(repoUrl.lastIndexOf("/") + 1);

        return repoName.replace(".git", "");
    }





}