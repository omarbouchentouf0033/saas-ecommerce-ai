package com.example.saas.controller;

import com.example.saas.dto.ProductRequest;
import com.example.saas.entity.Product;
import com.example.saas.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor

public class ProductController {

    private final ProductService productService;

    @PostMapping("/{storeId}")
    public String addProduct(
            @PathVariable Long storeId,
            @RequestBody ProductRequest request) {

        return productService.addProduct(storeId, request);
    }

    @GetMapping("/{storeId}")
    public List<Product> getProducts(
            @PathVariable Long storeId) {

        return productService.getProductsByStore(storeId);
    }
}