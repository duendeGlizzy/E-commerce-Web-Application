package com.e_commerce.demo.services;

import org.springframework.stereotype.Service;

@Service("ADMIN")
public class AdminRoleService implements AuthService {

    @Override
    public String getDashboardRoute(){
        return "/admin/dashboard";
    }
}
