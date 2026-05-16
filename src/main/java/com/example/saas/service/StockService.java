package com.example.saas.service;

import com.example.saas.entity.Product;
import com.example.saas.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor

public class StockService {

    private final ProductRepository productRepository;

    // produits en stock faible
    public List<Product> getLowStockProducts(Long storeId) {

        List<Product> products = productRepository.findByStoreId(storeId);

        return products.stream()
                .filter(p -> p.getStock() <= 5)
                .collect(Collectors.toList());
    }

    // vérifier si un produit est en rupture
    public boolean isLowStock(Product product) {
        return product.getStock() <= 5;
    }
}