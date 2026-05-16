package com.example.saas.entity;

import com.example.saas.enums.StoreStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "stores")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Store {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String logo;

    private String theme;

    @Enumerated(EnumType.STRING)
    private StoreStatus status;

    private LocalDateTime createdAt;

    @OneToOne
    @JoinColumn(name = "owner_id")
    private User owner;
}