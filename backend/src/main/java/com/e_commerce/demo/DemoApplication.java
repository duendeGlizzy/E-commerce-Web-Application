package com.e_commerce.demo;

import com.e_commerce.demo.entities.User;
import com.e_commerce.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;


@SpringBootApplication
public class DemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}




	@Bean
	CommandLineRunner seedUsers(UserRepository userRepository
			, PasswordEncoder passwordEncoder) {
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


			}










		};


	}




}
