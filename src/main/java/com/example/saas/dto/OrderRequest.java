package com.example.saas.dto;

import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {

    private Long storeId;

    private List<OrderItemRequest> items;
}