package com.example.saas.service;

import org.springframework.stereotype.Service;

@Service

public class NotificationService {

    // simulation email / notification
    public void sendLowStockAlert(String productName, int stock) {

        System.out.println(
                "⚠ ALERT: Product " + productName +
                        " is low on stock! Remaining: " + stock
        );
    }

    public void sendOrderConfirmation(String email) {

        System.out.println(
                "📩 Order confirmation sent to: " + email
        );
    }
}