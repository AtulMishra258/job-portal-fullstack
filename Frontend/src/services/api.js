import axios from 'axios';

//const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

//VITE_API_BASE_URL= 'http://localhost:8090';
const API_BASE_URL  = 'http://localhost:8090';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────
export async function login(credentials) {
  // TODO: Replace with your Spring Boot endpoint: POST /auth/login
   return apiClient.post('/auth/login', credentials);
 // return Promise.resolve({
   // data: {
   //   token: 'dummy-jwt-token',
   //   user: { id: 1, name: 'John Doe', email: credentials.email, role: 'JOB_SEEKER' },
   // },
 // })
 ;
}

export async function register(data) {
  //TODO: Replace with your Spring Boot endpoint: POST /auth/register
   return apiClient.post('/auth/register', data);
  // return Promise.resolve({
  //   data: {
  //     token: 'dummy-jwt-token',
  //     user: { id: 1, name: data.name, email: data.email, role: 'JOB_SEEKER' },
  //   },
  // });
}

// ── Jobs ──────────────────────────────────────────────────────────────
export async function fetchJobs(params = {}) {
  // TODO: Replace with your Spring Boot endpoint: GET /jobs
  // return apiClient.get('/jobs', { params });
  const mockJobs = [
    { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'San Francisco, CA', type: 'Full-time', salary: '$120k - $160k', posted: '2 days ago', description: 'Build modern web applications with React.', skills: ['React', 'TypeScript', 'Tailwind CSS'] },
    { id: 2, title: 'Backend Engineer', company: 'DataFlow', location: 'Remote', type: 'Full-time', salary: '$130k - $170k', posted: '1 day ago', description: 'Design and implement REST APIs with Spring Boot.', skills: ['Java', 'Spring Boot', 'PostgreSQL'] },
    { id: 3, title: 'DevOps Engineer', company: 'CloudNine', location: 'Austin, TX', type: 'Full-time', salary: '$125k - $165k', posted: '3 days ago', description: 'Manage CI/CD pipelines and cloud infrastructure.', skills: ['Docker', 'Kubernetes', 'AWS'] },
    { id: 4, title: 'UX Designer', company: 'DesignHub', location: 'New York, NY', type: 'Contract', salary: '$90k - $120k', posted: '5 days ago', description: 'Create intuitive user experiences for SaaS products.', skills: ['Figma', 'User Research', 'Prototyping'] },
    { id: 5, title: 'Data Scientist', company: 'AnalyticsAI', location: 'Seattle, WA', type: 'Full-time', salary: '$140k - $180k', posted: '1 week ago', description: 'Build ML models and analyze large datasets.', skills: ['Python', 'TensorFlow', 'SQL'] },
    { id: 6, title: 'Mobile Developer', company: 'AppWorks', location: 'Remote', type: 'Part-time', salary: '$80k - $110k', posted: '4 days ago', description: 'Develop cross-platform mobile apps with React Native.', skills: ['React Native', 'iOS', 'Android'] },
  ];
  return Promise.resolve({ data: mockJobs });
}

export async function fetchJobById(id) {
  // TODO: Replace with your Spring Boot endpoint: GET /jobs/{id}
  // return apiClient.get(`/jobs/${id}`);
  const job = {
    id,
    title: 'Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120k - $160k',
    posted: '2 days ago',
    description: `We are looking for a skilled Frontend Developer to join our growing team. You will be responsible for building and maintaining modern web applications using React and related technologies.\n\nRequirements:\n- 3+ years of experience with React\n- Strong TypeScript skills\n- Experience with REST APIs and state management\n- Familiarity with testing frameworks\n\nNice to have:\n- Experience with Next.js\n- Knowledge of CI/CD pipelines\n- Open source contributions`,
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Jest'],
    requirements: ['3+ years React experience', 'Strong TypeScript skills', 'REST API integration', 'Testing experience'],
  };
  return Promise.resolve({ data: job });
}

// ── Applications ──────────────────────────────────────────────────────
export async function applyForJob(jobId, applicationData) {
  // TODO: Replace with your Spring Boot endpoint: POST /jobs/{jobId}/apply
  // return apiClient.post(`/jobs/${jobId}/apply`, applicationData);
  return Promise.resolve({ data: { success: true, message: 'Application submitted successfully' } });
}

export async function fetchMyApplications() {
  // TODO: Replace with your Spring Boot endpoint: GET /applications
  // return apiClient.get('/applications');
  return Promise.resolve({
    data: [
      { id: 1, jobId: 1, jobTitle: 'Frontend Developer', company: 'TechCorp', status: 'APPLIED', appliedDate: '2024-01-15' },
      { id: 2, jobId: 2, jobTitle: 'Backend Engineer', company: 'DataFlow', status: 'INTERVIEW', appliedDate: '2024-01-10' },
      { id: 3, jobId: 5, jobTitle: 'Data Scientist', company: 'AnalyticsAI', status: 'REJECTED', appliedDate: '2024-01-05' },
    ],
  });
}

// ── User Profile ─────────────────────────────────────────────────────
export async function fetchProfile() {
  // TODO: Replace with your Spring Boot endpoint: GET /users/me
  // return apiClient.get('/users/me');
  return Promise.resolve({
    data: {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 555-0123',
      location: 'San Francisco, CA',
      title: 'Senior Frontend Developer',
      bio: 'Passionate developer with 5+ years of experience building modern web applications.',
      skills: ['React', 'TypeScript', 'Node.js', 'Python', 'SQL'],
      experience: [
        { company: 'TechCorp', role: 'Frontend Developer', startDate: '2021-06', endDate: 'Present' },
        { company: 'WebAgency', role: 'Junior Developer', startDate: '2019-01', endDate: '2021-05' },
      ],
      education: [
        { institution: 'UC Berkeley', degree: 'B.S. Computer Science', year: '2019' },
      ],
    },
  });
}

export async function updateProfile(profileData) {
  // TODO: Replace with your Spring Boot endpoint: PUT /users/me
  // return apiClient.put('/users/me', profileData);
  return Promise.resolve({ data: { ...profileData, id: 1 } });
}

// ── Dashboard Stats ──────────────────────────────────────────────────
export async function fetchDashboardStats() {
  // TODO: Replace with your Spring Boot endpoint: GET /dashboard/stats
  // return apiClient.get('/dashboard/stats');
  return Promise.resolve({
    data: {
      totalApplications: 12,
      interviews: 3,
      offers: 1,
      savedJobs: 8,
      recentApplications: [
        { id: 1, jobTitle: 'Frontend Developer', company: 'TechCorp', status: 'APPLIED', date: '2 days ago' },
        { id: 2, jobTitle: 'Backend Engineer', company: 'DataFlow', status: 'INTERVIEW', date: '5 days ago' },
        { id: 3, jobTitle: 'UX Designer', company: 'DesignHub', status: 'UNDER_REVIEW', date: '1 week ago' },
      ],
    },
  });
}

export default apiClient;
