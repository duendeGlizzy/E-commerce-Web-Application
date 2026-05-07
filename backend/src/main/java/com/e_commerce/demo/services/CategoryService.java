package com.e_commerce.demo.services;

import com.e_commerce.demo.dto.CategoryDTO;
import com.e_commerce.demo.entities.Category;
import com.e_commerce.demo.entities.Product;
import com.e_commerce.demo.repository.ProductRepository;
import org.springframework.stereotype.Service;
import com.e_commerce.demo.repository.CategoryRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public CategoryService(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    private CategoryDTO mapToDTO(Category category) {
        CategoryDTO categoryDTO = new CategoryDTO();
        categoryDTO.setCategoryId(category.getId());
        categoryDTO.setName(category.getName());
        categoryDTO.setDescription(category.getDescription());
        return categoryDTO;
    }

    private Category mapToCategory(CategoryDTO categoryDTO) {
        Category category = new Category();
        category.setName(categoryDTO.getName());
        category.setDescription(categoryDTO.getDescription());
        return category;
    }

    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public CategoryDTO getCategoryById(int id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));
        return mapToDTO(category);
    }

    public CategoryDTO saveCategory(CategoryDTO categoryDTO) {
        Category category = mapToCategory(categoryDTO);
        Category savedCategory = categoryRepository.save(category);
        return mapToDTO(savedCategory);
    }

    public CategoryDTO updateCategory(int id, CategoryDTO categoryDTO) {
        Category currentCategory = categoryRepository.findById(id)
                        .orElseThrow(() -> new IllegalArgumentException("Category not found"));


        currentCategory.setName(categoryDTO.getName());
        currentCategory.setDescription(categoryDTO.getDescription());
        return mapToDTO(categoryRepository.save(currentCategory));
    }
    public void deleteCategoryById(int id) {
        if(!categoryRepository.existsById(id)) {
            throw new IllegalArgumentException("Category not found");
        }
        List<Product> products = productRepository.findByCategory_Id(id);

        if(!products.isEmpty()) {
            throw new RuntimeException("Cannot delete category with existing products");
        }

        categoryRepository.deleteById(id);
    }
}
