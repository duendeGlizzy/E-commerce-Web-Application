package com.e_commerce.demo.services;

import com.e_commerce.demo.dto.*;
import com.e_commerce.demo.entities.Order;
import com.e_commerce.demo.entities.OrderItem;
import com.e_commerce.demo.entities.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.e_commerce.demo.repository.OrderRepository;
import com.e_commerce.demo.repository.UserRepository;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final OrderItemService orderItemService;
    private final UserService userService;

    private OrderDTO mapToDTO(Order order) {
        OrderDTO dto = new OrderDTO();

        dto.setOrderId(order.getOrderId());
        dto.setUserId(order.getUser().getUserId());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus());

        dto.setItems(
                order.getOrderItems()
                        .stream()
                        .map(this::mapToItemDTO)
                        .collect(Collectors.toList())
        );

        return dto;
    }
    private OrderItemDTO mapToItemDTO(OrderItem orderItem) {
        OrderItemDTO dto = new OrderItemDTO();

        dto.setProductId(orderItem.getProduct().getProductId());
        dto.setQuantity(orderItem.getQuantity());
        dto.setPrice(orderItem.getPrice());
        dto.setProductName(orderItem.getProduct().getName());
        return dto;
    }

    public OrderDTO cancelOrder(int id){
        Order order = orderRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Order not found"));

        //confirm Ownership
        User currentUser = userService.getCurrentUser();
        if(!currentUser.getRole().equals("ADMIN") && currentUser.getUserId() != order.getUser().getUserId()) {
            throw new RuntimeException("User not authorized");
        }
        order.setStatus(Order.Status.CANCELLED);
        return mapToDTO(orderRepository.save(order));
    }

    public OrderDTO findById(int id){
        Order order = orderRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Order not found"));

        //confirm Ownership
        User currentUser = userService.getCurrentUser();
        if(!currentUser.getRole().equals("ADMIN") && currentUser.getUserId() != order.getUser().getUserId()) {
            throw new RuntimeException("User not authorized");
        }
        return mapToDTO(order);
    }










    @Transactional
    public CheckoutResponseDTO checkout(CheckoutDTO dto){

        User user = userService.getCurrentUser();

        Order order = new Order();
        order.setUser(user);
        order.setStatus(Order.Status.PENDING);
        order = orderRepository.save(order);

        BigDecimal total = BigDecimal.ZERO;

        List<OrderItemDTO> itemNames = new ArrayList<>();
        for(CheckoutItemDTO item : dto.getItems()){

            OrderItem orderItem = orderItemService.createOrderItem(
                    order, item.getProductId(), item.getQuantity());


            itemNames.add(mapToItemDTO(orderItem));
            total =  total.add(
                    orderItem.getPrice()
                            .multiply(BigDecimal.valueOf(orderItem.getQuantity())));
        }
        order.setTotalAmount(total);
        order = orderRepository.save(order);

        CheckoutResponseDTO responseDTO = new CheckoutResponseDTO();

        responseDTO.setOrderId(order.getOrderId());
        responseDTO.setUserId(order.getUser().getUserId());
        responseDTO.setTotalAmount(total);
        responseDTO.setStatus(order.getStatus());
        responseDTO.setMessage("Checkout successful");
        responseDTO.setItems(itemNames);



        return responseDTO;
    }

    public List<OrderDTO> findAll(){
        return orderRepository.findAll()
                .stream()
                .map(this::mapToDTO).collect(Collectors.toList());
    }

}
