package com.e_commerce.demo.controllers;

import com.e_commerce.demo.dto.LoginDTO;
import com.e_commerce.demo.entities.User;
import com.e_commerce.demo.repository.UserRepository;
import com.e_commerce.demo.services.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final Map<String, AuthService> authServices;



    @PostMapping("/login")
    public String login(@RequestBody LoginDTO loginDTO){

        User user = userRepository.findByUsername(loginDTO.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getPassword().equals(loginDTO.getPassword())){
            throw new RuntimeException("Wrong password");
        }
        String role = user.getRole();
        if(role ==null){
            throw new RuntimeException("Role not found");
        }
        AuthService service = authServices.get(user.getRole().toUpperCase());

        if(service == null){
            throw new RuntimeException("Invalid role");
        }
        return service.getDashboardRoute();
    }
}
