package com.jobportalapp.JobApp.controller;

import java.net.http.HttpRequest;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportalapp.JobApp.model.JobPost;
import com.jobportalapp.JobApp.service.JobService;

import jakarta.servlet.http.HttpServletRequest;



@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {
	
	@Autowired
	private JobService service;
	
	
	@GetMapping(path = "jobPosts" , produces = "application/json")
	public List<JobPost> getAllJobs(HttpServletRequest request) {	
		System.out.println(request.getSession().getId());
		
		return service.getAllJobs();
	}
	
	@GetMapping("jobPost/{postId}")
	public JobPost getJob(@PathVariable("postId") int postId) {	
		return service.getJob(postId);
	}
	
	
	
	@PostMapping(path = "jobPosts" , consumes = "application/json")
	public JobPost addJob(@RequestBody JobPost jobpost) {	
		return service.addJob(jobpost);
	}
	
	@PutMapping("jobPost")
	public JobPost updateJob(@RequestBody JobPost jobPost) {
		 service.ser_updateJob(jobPost);
		 return service.getJob(jobPost.getPostId());
	}
	
	@DeleteMapping("jobPost/{postId}")
	public int deleteJob(@PathVariable("postId") int postId ) {
		 service.ser_deleteJob(postId);
		 return postId;
	}
	
	@GetMapping("/load")
	public String loadStaticData(){
		service.loadStatic();
		return "success";
	}
	
	@GetMapping("/keyword/{keyword}")
	public List<JobPost> searchByKeyword(@PathVariable("keyword") String keyword){
		return service.findByPostDescContainingOrpostProfileContaining(keyword);
	}
	
	@GetMapping("/keywords/{keyword}")
	public List<JobPost> findBySqlQuery(@PathVariable("keyword") String keyword){
		return service.findByPostDescContainingOrpostProfileContaining(keyword);
	}
}
