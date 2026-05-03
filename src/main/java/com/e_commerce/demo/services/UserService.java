package com.e_commerce.demo.services;
import java.util.stream.Collectors;

import com.e_commerce.demo.dto.UserDTO;
import com.e_commerce.demo.entities.User;
import org.springframework.stereotype.Service;
import com.e_commerce.demo.repository.UserRepository;

import java.util.List;

import static java.util.stream.StreamSupport.stream;

@Service
public class UserService {

    private final UserRepository userRepository;


    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    private UserDTO mapToDTO(User user) {
        UserDTO userDTO = new UserDTO();
        userDTO.setUserId(user.getUserId());
        userDTO.setUsername(user.getUsername());
        userDTO.setEmail(user.getEmail());
        return userDTO;
    }

    private User mapToUser(UserDTO userDTO) {
        User user = new User();
        user.setUsername(userDTO.getUsername());
        user.setEmail(userDTO.getEmail());
        return user;
    }



    public List<UserDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public UserDTO getUserById(int id) {
            User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User with id " + id + " not found"));
            return mapToDTO(user);
    }

    public UserDTO createUser(UserDTO dto) {
        User user = mapToUser(dto);
        User savedUser = userRepository.save(user);
        return mapToDTO(savedUser);
    }

    public UserDTO updateUser(int id, UserDTO dto) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User with id " + id + " not found"));

        existingUser.setUsername(dto.getUsername());
        existingUser.setEmail(dto.getEmail());
        return mapToDTO(userRepository.save(existingUser));
    }
    public void deleteUser(int id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User with id " + id + " not found");
        }
        userRepository.deleteById(id);
    }



}
