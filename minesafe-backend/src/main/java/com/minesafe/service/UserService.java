package com.minesafe.service;

import com.minesafe.dto.RegisterRequest;
import com.minesafe.dto.UserDTO;
import java.util.List;

public interface UserService {
    List<UserDTO> getAllUsers(String roleName);
    UserDTO getUserById(Long id);
    UserDTO createUser(RegisterRequest request);
    UserDTO updateUser(Long id, UserDTO userDTO);
    void deleteUser(Long id);
}
