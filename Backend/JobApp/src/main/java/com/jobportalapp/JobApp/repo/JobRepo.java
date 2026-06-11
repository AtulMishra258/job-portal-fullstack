package com.jobportalapp.JobApp.repo;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.jobportalapp.JobApp.model.JobPost;





@Repository
public interface JobRepo extends JpaRepository<JobPost, Integer>{
	
	
	List<JobPost> findByPostProfileContainingOrPostDescContaining(String postProfile, String postDesc);
	
	@Query("SELECT jobs FROM JobPost jobs WHERE lower(jobs.postDesc) LIKE lower(concat('%', ?1, '%')) OR lower(jobs.postDesc) LIKE lower(concat('%', ?2, '%'))")
	List<JobPost> findBySearchQuery(String keyword1, String keyword2);
	
//	List<JobPost> jobs = new ArrayList<>();
//	
//	
//	public JobRepo() {
//
//	jobs.add(new JobPost(1, "Java Developer", "Must have good experience in core Java and advanced Java", 2, List.of("Core Java", "J2EE", "Spring Boot", "Hibernate")));
//
////		// Frontend Developer Job Post
//	jobs.add(new JobPost(2, "Frontend Developer", "Experience in building responsive web applications using React",
//					3, Arrays.asList("HTML", "CSS", "JavaScript", "React")));
//
////		// Data Scientist Job Post
//		jobs.add(new JobPost(3, "Data Scientist", "Strong background in machine learning and data analysis", 4,
//				List.of("Python", "Machine Learning", "Data Analysis")));
////
//		// Network Engineer Job Post
//		jobs.add(new JobPost(4, "Network Engineer",
//				"Design and implement computer networks for efficient data communication", 5,
//			List.of("Networking", "Cisco", "Routing", "Switching")));
//
//		// Mobile App Developer Job Post
//	jobs.add(new JobPost(5, "Mobile App Developer", "Experience in mobile app development for iOS and Android",
//					3, List.of("iOS Development", "Android Development", "Mobile App")));
//	}
//
//	public List<JobPost> returnAllJobPosts() {
//		System.out.println("Inside retrun all job");
//		return jobs;
//	}
//
//	// method to save a job post object into arrayList
//	public JobPost addJobPost(JobPost job) {
//		jobs.add(job);
//		System.out.println("addJobPost called and added");
//		System.out.println(jobs.toString());
//		return job;
//
//
//	}
//
//	public JobPost getJob(int postId) {
//		for(JobPost jobpost : jobs) {
//			if(jobpost.getPostId() == postId) {
//				return jobpost;
//			}
//		}
//		return null;
//	}
//
//	public void repo_updateJob(JobPost jobPost) {
//		
//		for(JobPost jobpost : jobs) {
//			if (jobpost.getPostId() == jobPost.getPostId()) {
//				jobpost.setPostDesc(jobPost.getPostDesc());
//				jobpost.setPostProfile(jobPost.getPostProfile());
//				jobpost.setReqExperience(jobPost.getReqExperience());
//				jobpost.setPostTechStack(jobPost.getPostTechStack());
//				}
//		}
//		//return null;
//	}
//
//	public void repo_deleteJob(int postId) {
//	
//		for(JobPost jobpost : jobs) {
//			if(jobpost.getPostId() == postId) 
//				jobs.remove(jobpost);
//		}
//		
//		
//	}

}
