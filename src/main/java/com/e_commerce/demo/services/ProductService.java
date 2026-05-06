package com.e_commerce.demo.services;

import com.e_commerce.demo.dto.ProductDTO;
import com.e_commerce.demo.entities.Category;
import com.e_commerce.demo.entities.Product;
import org.springframework.stereotype.Service;
import com.e_commerce.demo.repository.CategoryRepository;
import com.e_commerce.demo.repository.ProductRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    private ProductDTO mapToDTO(Product product) {
        ProductDTO productDTO = new ProductDTO();
        productDTO.setId(product.getProductId());
        productDTO.setName(product.getName());
        productDTO.setDescription(product.getDescription());
        productDTO.setPrice(product.getPrice());
        productDTO.setStock(product.getStock());
        productDTO.setCategoryId(
                product.getCategory() != null ? product.getCategory().getId() : null);
        return productDTO;
    }

    private Product mapToProduct(ProductDTO productDTO) {
        Product product = new Product();
        product.setName(productDTO.getName());
        product.setDescription(productDTO.getDescription());
        product.setPrice(productDTO.getPrice());
        product.setStock(productDTO.getStock());

        if(productDTO.getCategoryId() != null){
            Category category = categoryRepository.findById(productDTO.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setCategory(category);
        }else{
            product.setCategory(null);
        }
        return product;
    }

    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }
    public ProductDTO getProductById(int id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
        return mapToDTO(product);
    }
    public ProductDTO addProduct(ProductDTO productDTO) {
        Product product = mapToProduct(productDTO);
        Product savedProduct = productRepository.save(product);
        return mapToDTO(savedProduct);

    }
    public ProductDTO updateProduct(int id, ProductDTO productDTO) {
        Product currentProduct = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

        currentProduct.setName(productDTO.getName());
        currentProduct.setDescription(productDTO.getDescription());
        currentProduct.setPrice(productDTO.getPrice());
        currentProduct.setStock(productDTO.getStock());

        if(productDTO.getCategoryId() != null){
            Category category = categoryRepository.findById(productDTO.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            currentProduct.setCategory(category);
        }else{
            currentProduct.setCategory(null);
        }
        return mapToDTO(productRepository.save(currentProduct));
    }
    public void deleteProduct(int id) {
        if(!productRepository.existsById(id)) {
            throw new IllegalArgumentException("Product not found");
        }
        productRepository.deleteById(id);
    }

    public List<ProductDTO> findByCategory(Integer categoryId) {

        return productRepository.findByCategory_Id(categoryId)
                .stream()
                .map(this::mapToDTO)
                .toList();
    }
}
