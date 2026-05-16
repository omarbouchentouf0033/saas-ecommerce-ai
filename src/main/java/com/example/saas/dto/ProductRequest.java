package com.example.saas.dto;

import lombok.Data;

@Data
public class ProductRequest {

    private String name;
    private String description;
    private double price;
    private int stock;
    private String image;
    private String category;
}