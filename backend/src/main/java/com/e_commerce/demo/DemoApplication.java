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
	CommandLineRunner seedUsers(UserRepository userRepository,
			 CategoryRepository categoryRepository,
			 ProductRepository productRepository,
			 PasswordEncoder passwordEncoder) {
		return args -> {

			if(userRepository.count() == 0) {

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


				Category electronics = new Category();
				electronics.setName("Electronics");
				electronics.setDescription("Tech");
				electronics = categoryRepository.save(electronics);

				Category clothing = new Category();
				clothing.setName("Clothing");
				clothing.setDescription("Apparel");
				clothing = categoryRepository.save(clothing);

				Product p1 = new Product();
				p1.setName("iPhone 15");
				p1.setDescription("Latest Apple phone");
				p1.setPrice(new BigDecimal("999.99"));
				p1.setStock(10);
				p1.setCategory(electronics);
				productRepository.save(p1);

				Product p2 = new Product();
				p2.setName("Nike Shoes");
				p2.setDescription("Running shoes");
				p2.setPrice(new BigDecimal("129.99"));
				p2.setStock(25);
				p2.setCategory(clothing);
				productRepository.save(p2);
			}










		};


	}




}
