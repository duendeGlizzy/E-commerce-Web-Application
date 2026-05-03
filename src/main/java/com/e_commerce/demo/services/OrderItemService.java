package com.e_commerce.demo.services;

import com.e_commerce.demo.entities.Order;
import com.e_commerce.demo.entities.OrderItem;
import com.e_commerce.demo.entities.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.e_commerce.demo.repository.OrderItemRepository;
import com.e_commerce.demo.repository.ProductRepository;

@Service
@RequiredArgsConstructor
public class OrderItemService {

    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    public OrderItem createOrderItem(Order order, int productId, int quantity) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if(product.getStock() < quantity) {
            throw new RuntimeException("Stock exceeds quantity");
        }

        product.setStock(product.getStock() - quantity);
        productRepository.save(product);

        OrderItem item = new OrderItem();
        item.setOrder(order);
        item.setProduct(product);
        item.setQuantity(quantity);
        item.setPrice(product.getPrice());
        return orderItemRepository.save(item);
    }
}
