package com.example.saas.controller;

import com.example.saas.dto.CreateStoreRequest;
import com.example.saas.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stores")
@RequiredArgsConstructor

public class StoreController {

    private final StoreService storeService;

    @PostMapping
    public String createStore(
            @RequestBody CreateStoreRequest request) {

        return storeService.createStore(request);
    }
}