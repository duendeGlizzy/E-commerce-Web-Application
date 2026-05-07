package com.e_commerce.demo.dto;

import com.e_commerce.demo.entities.User;
import lombok.Data;

@Data
public class UserDTO {
    private int userId;
    private String username;
    private String email;
    private String role;
    private String password;

}