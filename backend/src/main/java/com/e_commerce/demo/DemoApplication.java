package com.e_commerce.demo;

import com.e_commerce.demo.entities.Category;
import com.e_commerce.demo.entities.Product;
import com.e_commerce.demo.entities.User;
import com.e_commerce.demo.repository.CategoryRepository;
import com.e_commerce.demo.repository.ProductRepository;
import com.e_commerce.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;


@SpringBootApplication
public class DemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}

	
@Bean
CommandLineRunner seedData(
        UserRepository userRepository,
        CategoryRepository categoryRepository,
        ProductRepository productRepository,
        PasswordEncoder passwordEncoder) {

    return args -> {

        System.out.println("=== SEEDER RUNNING ===");

        // USERS
        if (!userRepository.existsByUsername("admin")) {

            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("password"));
            admin.setRole("ADMIN");
            admin.setEmail("admin@test.com");
            userRepository.save(admin);

            User user = new User();
            user.setUsername("user");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRole("USER");
            user.setEmail("user@test.com");
            userRepository.save(user);

            System.out.println("Users seeded");
        } else {
            System.out.println("Users already exist, skipping seed");
        }

        System.out.println("=== SEEDER COMPLETE ===");
    };
}








}
