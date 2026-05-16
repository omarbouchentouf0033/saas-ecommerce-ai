package com.example.saas.service;

import com.example.saas.dto.CreateStoreRequest;
import com.example.saas.entity.Store;
import com.example.saas.entity.User;
import com.example.saas.enums.Role;
import com.example.saas.enums.StoreStatus;
import com.example.saas.repository.StoreRepository;
import com.example.saas.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor

public class StoreService {

    private final StoreRepository storeRepository;
    private final AuthService authService;
    private final UserRepository userRepository;

    public String createStore(CreateStoreRequest request) {

        User currentUser = authService.getCurrentUser();

        Store store = Store.builder()
                .name(request.getName())
                .logo(request.getLogo())
                .theme(request.getTheme())
                .status(StoreStatus.TRIAL)
                .createdAt(LocalDateTime.now())
                .owner(currentUser)
                .build();

        storeRepository.save(store);

        currentUser.setRole(Role.STORE_ADMIN);

        userRepository.save(currentUser);

        return "Store created successfully";
    }
}