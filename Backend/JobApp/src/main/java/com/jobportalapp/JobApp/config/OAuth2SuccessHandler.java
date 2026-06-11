package com.jobportalapp.JobApp.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import com.jobportalapp.JobApp.model.User;
import com.jobportalapp.JobApp.repo.UserRepo;
import com.jobportalapp.JobApp.service.JwtService;

import org.springframework.beans.factory.annotation.Autowired;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

@Component
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    @Autowired
    private UserRepo userRepository;

    @Autowired
    private JwtService jwtService;

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException {

        // 1. Get Google user
        OAuth2User oAuth2User =  (OAuth2User) authentication.getPrincipal();

        String email = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");
        String googleId = oAuth2User.getAttribute("sub");

        // 2. Check if user exists
        //Optional<User> findByUserEmail(String email);
        User user = userRepository.findByUserEmail(email);

     // 2. If user does not exist → create new
     if (user == null) {

         user = new User();
         user.setUserEmail(email);
         user.setFirstName(name);
         user.setUserRole("EMPLOYEE");

         user.setAuthProvider("GOOGLE");
         user.setGoogleId(googleId);

         user = userRepository.save(user);
     }

        // 4. If user exists but first time Google login
        if (user.getAuthProvider() == null) {
            user.setAuthProvider(googleId);
            user.setGoogleId(googleId);
            userRepository.save(user);
        }

        // 5. Generate JWT
        String token = jwtService.generateToken(user.getUserEmail());

        // 6. Redirect to React frontend
       // String redirectUrl = "http://localhost:5173/oauth-success?token=" + token;
//        String redirectUrl =
//                "http://localhost:5173/oauth-success?token="
//                + token
//                + "&email=" + URLEncoder.encode(user.getUserEmail(), StandardCharsets.UTF_8);
                
                String redirectUrl =
                	    "http://localhost:5173/oauth-success"
                	    + "?token=" + URLEncoder.encode(token, StandardCharsets.UTF_8)
                	    + "&username=" + URLEncoder.encode(
                	            user.getFirstName() + " " + user.getLastName(),
                	            StandardCharsets.UTF_8)
                	    + "&role=" + URLEncoder.encode(
                	            user.getUserRole(),
                	            StandardCharsets.UTF_8);

        response.sendRedirect(redirectUrl);
    }
}
