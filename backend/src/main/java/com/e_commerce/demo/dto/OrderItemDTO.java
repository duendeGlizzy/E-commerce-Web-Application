package com.e_commerce.demo.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class OrderItemDTO {
    private int productId;
    private String productName;
    private int quantity;
    private BigDecimal price;
}
