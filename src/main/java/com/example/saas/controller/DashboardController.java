package com.example.saas.controller;

import com.example.saas.dto.DashboardResponse;
import com.example.saas.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor

public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/{storeId}")
    public DashboardResponse getDashboard(@PathVariable Long storeId) {
        return dashboardService.getDashboard(storeId);
    }
}