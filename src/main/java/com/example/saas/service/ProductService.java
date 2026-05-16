package com.example.saas.service;

import com.example.saas.dto.ProductRequest;
import com.example.saas.entity.Product;
import com.example.saas.entity.Store;
import com.example.saas.repository.ProductRepository;
import com.example.saas.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.saas.service.NotificationService;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor

public class ProductService {

    private final ProductRepository productRepository;
    private final StoreRepository storeRepository;
    private final AuthService authService;

    public String addProduct(Long storeId, ProductRequest request) {

        Store store = storeRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .image(request.getImage())
                .category(request.getCategory())
                .createdAt(LocalDateTime.now())
                .store(store)
                .build();

        productRepository.save(product);

        // 🚨 STOCK ALERT CHECK
        if (stockService.isLowStock(product)) {
            notificationService.sendLowStockAlert(
                    product.getName(),
                    product.getStock()
            );
        }

        return "Product added successfully";
    }

    public List<Product> getProductsByStore(Long storeId) {
        return productRepository.findByStoreId(storeId);
    }

    private final NotificationService notificationService;
    private final StockService stockService;
}