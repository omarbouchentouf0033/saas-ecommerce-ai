package com.example.saas.dto;

import lombok.Data;

@Data
public class DashboardResponse {

    private double totalRevenue;

    private long totalOrders;

    private long totalProducts;

    private long lowStockProducts;
}