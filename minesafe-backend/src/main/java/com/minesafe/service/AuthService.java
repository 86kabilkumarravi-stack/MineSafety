package com.minesafe.service;

import com.minesafe.dto.LoginRequest;
import com.minesafe.dto.LoginResponse;
import com.minesafe.dto.RegisterRequest;
import com.minesafe.dto.UserDTO;

public interface AuthService {
    LoginResponse login(LoginRequest request);
    UserDTO register(RegisterRequest request);
}
