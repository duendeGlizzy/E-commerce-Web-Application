package com.e_commerce.demo.controllers;

import com.e_commerce.demo.dto.CheckoutDTO;
import com.e_commerce.demo.dto.CheckoutResponseDTO;
import com.e_commerce.demo.dto.OrderDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.e_commerce.demo.services.OrderService;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;


    @PostMapping("/checkout")
    public CheckoutResponseDTO checkout(@RequestBody CheckoutDTO checkoutDTO) {
        return orderService.checkout(checkoutDTO);
    }

    @GetMapping
    public List<OrderDTO> getOrders() {
        return orderService.findAll();
    }

    @GetMapping("/{id}")
    public OrderDTO getOrder(@PathVariable int id) {
        return orderService.findById(id);
    }

    @PutMapping("/{id}")
    public OrderDTO cancelOrder(@PathVariable int id) {
        return orderService.cancelOrder(id);
    }

}
