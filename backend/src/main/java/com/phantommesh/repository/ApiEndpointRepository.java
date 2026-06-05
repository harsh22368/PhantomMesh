package com.phantommesh.repository;

import com.phantommesh.entity.ApiEndpoint;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApiEndpointRepository extends JpaRepository<ApiEndpoint, Long> {

    void deleteByRepository(String repository);
}