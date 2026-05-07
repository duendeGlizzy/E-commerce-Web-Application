package com.e_commerce.demo.repository;

import com.e_commerce.demo.entities.Category;
import com.e_commerce.demo.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Integer> {



}
