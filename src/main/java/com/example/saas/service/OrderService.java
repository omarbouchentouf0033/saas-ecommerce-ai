package com.example.saas.service;

import com.example.saas.dto.OrderItemRequest;
import com.example.saas.dto.OrderRequest;
import com.example.saas.entity.*;
import com.example.saas.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor

public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final StoreRepository storeRepository;
    private final AuthService authService;

    public String createOrder(OrderRequest request) {

        User client = authService.getCurrentUser();

        Store store = storeRepository.findById(request.getStoreId())
                .orElseThrow(() -> new RuntimeException("Store not found"));

        List<OrderItem> items = new ArrayList<>();
        double total = 0;

        Order order = Order.builder()
                .client(client)
                .store(store)
                .status("PENDING")
                .createdAt(LocalDateTime.now())
                .build();

        order = orderRepository.save(order);

        for (OrderItemRequest itemReq : request.getItems()) {

            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            double price = product.getPrice() * itemReq.getQuantity();

            OrderItem item = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(itemReq.getQuantity())
                    .price(price)
                    .build();

            items.add(item);
            total += price;
        }

        order.setItems(items);
        order.setTotal(total);

        orderRepository.save(order);

        return "Order created successfully";
    }
}