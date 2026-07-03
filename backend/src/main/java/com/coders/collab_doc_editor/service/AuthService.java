package com.coders.collab_doc_editor.service;

import com.coders.collab_doc_editor.dto.LoginRequest;
import com.coders.collab_doc_editor.dto.RegisterRequest;
import com.coders.collab_doc_editor.model.User;
import com.coders.collab_doc_editor.repository.UserRepository;
import com.coders.collab_doc_editor.security.JwtTokenProvider;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
	private final JwtTokenProvider jwtTokenProvider;

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
			JwtTokenProvider jwtTokenProvider) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtTokenProvider = jwtTokenProvider;
	}

	@Transactional
	public String registerUser(RegisterRequest registerRequest) {
		// 1. Check if user credentials already exist
		if (userRepository.existsByUsername(registerRequest.getUsername())) {
			throw new RuntimeException("Error: Username is already taken!");
		}

		if (userRepository.existsByEmail(registerRequest.getEmail())) {
			throw new RuntimeException("Error: Email is already in use!");
		}

		// 2. Encrypt the cleartext password safely
		String encryptedPassword = passwordEncoder.encode(registerRequest.getPassword());

		// 3. Build and save the user entity
		User user = User.builder().username(registerRequest.getUsername()).email(registerRequest.getEmail())
				.passwordHash(encryptedPassword).build();

		userRepository.save(user);
		return "User registered successfully!";
	}

	public String loginUser(LoginRequest loginRequest) {
		// 1. Look up the user by username or email
		Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsernameOrEmail());

		if (userOptional.isEmpty()) {
			userOptional = userRepository.findByEmail(loginRequest.getUsernameOrEmail());
		}

		// 2. If user doesn't exist, throw an exception
		if (userOptional.isEmpty()) {
			throw new RuntimeException("Invalid username, email, or password!");
		}

		User user = userOptional.get();
		
		// 3. Verify if the raw password matches the encoded database hash
		if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPasswordHash())) {
			throw new RuntimeException("Invalid username, email, or password!");
		}

		// 4. Generate and return a secure JWT token string
		return jwtTokenProvider.generateToken(user.getUsername());
	}

}