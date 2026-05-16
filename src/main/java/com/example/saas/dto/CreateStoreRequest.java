package com.example.saas.dto;

import lombok.Data;

@Data

public class CreateStoreRequest {

    private String name;
    private String logo;
    private String theme;
}