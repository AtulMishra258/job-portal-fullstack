package com.jobportalapp.JobApp.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import com.jobportalapp.JobApp.model.User;
import com.jobportalapp.JobApp.service.JwtService;
import com.jobportalapp.JobApp.service.UserService;


@RestController
//@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
	
	@Autowired
	UserService user_service;
	
	@Autowired
	JwtService jwtService;
	
	@Autowired
	AuthenticationManager authenticationManager;
	
	@PostMapping("/auth/register")
	public ResponseEntity<User> registerUser(@RequestBody User user){
		user_service.ser_registerUser(user);
		return new ResponseEntity<>(user, HttpStatus.CREATED);
	}

	@GetMapping("users")
	public ResponseEntity<List<User>> userDetails(){
		List<User> users = user_service.getUsers();
		return new ResponseEntity<>(users, HttpStatus.CREATED);
	}
	
	@PostMapping("/auth/login")
	public ResponseEntity<Map<String,Object>>  loginUser(@RequestBody User user){
		
		System.out.println("Inside Auth Login");
		 System.out.println("Email: " + user.getUserEmail());
		    System.out.println("Password: " + user.getUserPassword());
		System.out.println(user.getUserId());

		Authentication authentication = authenticationManager.authenticate
				(new UsernamePasswordAuthenticationToken(user.getUserEmail() , user.getUserPassword()));
		
		if(authentication.isAuthenticated()) {
			
			 User userDetails  = user_service.getUserId(user.getUserEmail());
			System.out.println("Token Generated, OK" +  jwtService.generateToken(user.getUserEmail()));
            System.out.println(user.getFirstName());
            System.out.println(user.getLastName());
            System.out.println(user.getUserRole());


			Map<String, Object> response = new HashMap<>();
			
		    response.put("token", jwtService.generateToken(user.getUserEmail()));
		    response.put("user", Map.of(
		        "username",    String.join(" ", userDetails.getFirstName(), userDetails.getLastName()),
		        "userRole", userDetails.getUserRole())
		    );
		    return ResponseEntity.ok(response);
		    
			//return new ResponseEntity<>(jwtService.generateToken(user.getUserEmail()),HttpStatus.OK) ;
		}
//		else {
//			System.out.println("Token Failed, UNAUTH");
//			return new ResponseEntity<>("Login Failed" ,HttpStatus.UNAUTHORIZED);
//		}
		return null;
	
		
		  
}
}


