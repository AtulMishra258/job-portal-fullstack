package com.jobportalapp.JobApp.config;

import java.io.IOException;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.jobportalapp.JobApp.service.JwtService;
import com.jobportalapp.JobApp.service.MyUserDetailService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.context.ApplicationContext;

@Component
public class JwtFilter extends OncePerRequestFilter{
	
	@Autowired
	private JwtService jwtService;
	
	@Autowired
	private ApplicationContext context;
	
	

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
		
	    System.out.println("JWT Filter Executed");
	    
	    String path = request.getServletPath();

	    // Skip public endpoints
	    if (path.equals("/auth/register") || path.equals("/auth/login")) {
	    	filterChain.doFilter(request, response);
	        return;
	    }
		
	    
	    System.out.println("URI: " + request.getRequestURI());
	    System.out.println("Authorization Header: " + request.getHeader("Authorization"));
	    
	    
		 String authHeader = request.getHeader("Authorization");
		 String token = null;
		 String userEmail = null;
		 
		 if (authHeader != null && authHeader.startsWith("Bearer ")) {
			 
			  token = authHeader.substring(7);
			  userEmail = jwtService.extractUserName(token);
			  System.out.println("Extracted Email: " + jwtService.extractUserName(token));
			  System.out.println("Token User email " + userEmail);
		 }
		 
		 if(userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
			 
			 UserDetails userDetails = 
					 context.getBean(MyUserDetailService.class).loadUserByUsername(userEmail);
			 
			 if(jwtService.validateToken(token , userDetails)) {
				  UsernamePasswordAuthenticationToken authToken =
	                        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
	                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
	                SecurityContextHolder.getContext().setAuthentication(authToken);
	  			  System.out.println("Auth Token " + authToken);

			 } 
			           
		 }
		    System.out.println("JWT Filter Finished");
		    filterChain.doFilter(request, response);
		
	}

}
