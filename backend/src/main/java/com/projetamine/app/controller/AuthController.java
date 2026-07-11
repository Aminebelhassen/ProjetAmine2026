package com.projetamine.app.controller;

import com.projetamine.app.model.User;
import com.projetamine.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByUsername(username);

        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            return ResponseEntity.ok(Map.of("message", "Login réussi", "username", username));
        } else {
            return ResponseEntity.status(401).body(Map.of("message", "Nom d'utilisateur ou mot de passe incorrect"));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.status(400).body(Map.of("message", "Nom d'utilisateur déjà utilisé"));
        }
        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Utilisateur créé", "username", savedUser.getUsername()));
    }
}