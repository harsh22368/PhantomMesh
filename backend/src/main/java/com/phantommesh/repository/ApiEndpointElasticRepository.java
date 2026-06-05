package com.phantommesh.repository;

import com.phantommesh.entity.ApiEndpointDocument;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

public interface ApiEndpointElasticRepository
        extends ElasticsearchRepository<ApiEndpointDocument, String> {
}