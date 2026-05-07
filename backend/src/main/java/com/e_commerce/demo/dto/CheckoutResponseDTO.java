package com.e_commerce.demo.dto;

import com.e_commerce.demo.entities.Order;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class CheckoutResponseDTO {

    private int orderId;
    private int userId;
    private BigDecimal totalAmount;
    private Order.Status status;

    private List<OrderItemDTO> items;

    private String message;
}
