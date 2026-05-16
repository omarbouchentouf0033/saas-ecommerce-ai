package com.example.saas.service;

import com.example.saas.dto.DashboardResponse;
import com.example.saas.entity.Product;
import com.example.saas.entity.Store;
import com.example.saas.repository.OrderRepository;
import com.example.saas.repository.ProductRepository;
import com.example.saas.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor

public class DashboardService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final StoreRepository storeRepository;

    public DashboardResponse getDashboard(Long storeId) {

        Store store = storeRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));

        DashboardResponse response = new DashboardResponse();

        // TOTAL ORDERS
        long totalOrders = orderRepository.findAll()
                .stream()
                .filter(o -> o.getStore().getId().equals(storeId))
                .count();

        // TOTAL PRODUCTS
        List<Product> products = productRepository.findByStoreId(storeId);

        long totalProducts = products.size();

        // LOW STOCK
        long lowStock = products.stream()
                .filter(p -> p.getStock() < 5)
                .count();

        // REVENUE
        double revenue = orderRepository.findAll()
                .stream()
                .filter(o -> o.getStore().getId().equals(storeId))
                .mapToDouble(o -> o.getTotal())
                .sum();

        response.setTotalOrders(totalOrders);
        response.setTotalProducts(totalProducts);
        response.setLowStockProducts(lowStock);
        response.setTotalRevenue(revenue);

        return response;
    }
}