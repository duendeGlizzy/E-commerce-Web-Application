package com.e_commerce.demo.controllers;

import com.e_commerce.demo.dto.CheckoutDTO;
import com.e_commerce.demo.dto.CheckoutResponseDTO;
import com.e_commerce.demo.dto.OrderDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.e_commerce.demo.services.OrderService;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    @PreAuthorize("hasRole('USER')")
    @PostMapping("/checkout")
    public CheckoutResponseDTO checkout(@RequestBody CheckoutDTO checkoutDTO) {
        return orderService.checkout(checkoutDTO);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<OrderDTO> getOrders() {
        return orderService.findAll();
    }

    @PreAuthorize("hasRole('USER' or hasRole('ADMIN'))")
    @GetMapping("/{id}")
    public OrderDTO getOrder(@PathVariable int id) {
        return orderService.findById(id);
    }

    @PreAuthorize("hasRole('USER' or hasRole('ADMIN'))")
    @PutMapping("/{id}")
    public OrderDTO cancelOrder(@PathVariable int id) {
        return orderService.cancelOrder(id);
    }
}
