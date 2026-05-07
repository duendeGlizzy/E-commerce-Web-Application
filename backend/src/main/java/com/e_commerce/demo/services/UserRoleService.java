package com.e_commerce.demo.services;

import org.springframework.stereotype.Service;

@Service("USER")
public class UserRoleService implements AuthService {

    @Override
    public String getDashboardRoute(){
        return "/user/home";
    }
}
