package dto;

import entities.Order;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderDTO {
    private int orderId;
    private int userId;
    private BigDecimal totalAmount;
    private Order.Status status;
    private List<OrderItemDTO> items;
}
