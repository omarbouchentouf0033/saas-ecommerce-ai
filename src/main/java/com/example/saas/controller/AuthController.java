package com.example.saas.controller;

import com.example.saas.dto.RegisterRequest;
import com.example.saas.dto.LoginRequest;
import com.example.saas.dto.UserDTO;
import com.example.saas.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor

public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserDTO getCurrentUser() {
        return authService.getCurrentUserDTO();
    }
}