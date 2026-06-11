package com.jobportalapp.JobApp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.jobportalapp.JobApp.model.User;
import com.jobportalapp.JobApp.model.UserPrincipal;
import com.jobportalapp.JobApp.repo.UserRepo;

@Service
public class MyUserDetailService implements UserDetailsService{

	//private UserPrincipal userPrincipal;
	@Autowired
	private UserRepo userrepo;
	
	@Override
	public UserDetails loadUserByUsername(String userEmail) throws UsernameNotFoundException {
		
		User user = userrepo.findByUserEmail(userEmail);
		if(user == null) {
			System.out.println("User 404");
			throw new UsernameNotFoundException("User 404");
		}
		  return new UserPrincipal(user);
	}

}
