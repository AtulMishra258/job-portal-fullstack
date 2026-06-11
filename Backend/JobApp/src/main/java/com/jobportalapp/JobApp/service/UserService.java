package com.jobportalapp.JobApp.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.jobportalapp.JobApp.model.User;
import com.jobportalapp.JobApp.repo.UserRepo;

@Service
public class UserService {
	
	@Autowired
	private UserRepo repo;
	
    private BCryptPasswordEncoder encoder=new BCryptPasswordEncoder(12);

	public User ser_registerUser(User user) {
		user.setUserPassword(encoder.encode(user.getUserPassword()));
		return repo.save(user);
	}
	
	public List<User> getUsers() {
		return repo.findAll();
	}

	public User getUserId(String UserEmail) {
		return repo.findByUserEmail(UserEmail);
	}
}
