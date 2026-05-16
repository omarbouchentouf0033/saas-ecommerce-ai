package com.example.saas.controller;

import com.example.saas.dto.OrderRequest;
import com.example.saas.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor

public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public String createOrder(@RequestBody OrderRequest request) {
        return orderService.createOrder(request);
    }
}