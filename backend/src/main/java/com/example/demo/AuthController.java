package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // REGISTER
    @PostMapping("/register")
    public Map<String,String> register(@RequestBody User user){

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        repo.save(user);

        return Map.of("message","User registered successfully");
    }

    // LOGIN (✅ FIXED)
    @PostMapping("/login")
    public Map<String,Object> login(@RequestBody AuthRequest request){

        User user = repo.findByEmail(request.getEmail());

        if(user != null && passwordEncoder.matches(request.getPassword(), user.getPassword())){

            String token = jwtUtil.generateToken(user.getEmail());

            // ✅ FINAL FIX: RETURN ID ALSO
            return Map.of(
                    "token", token,
                    "id", user.getId(),
                    "email", user.getEmail()
            );
        }

        return Map.of("error","Invalid credentials");
    }
}