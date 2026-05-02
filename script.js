const jobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    salary: "$8/hr",
    location: "Remote"
  },
  {
    title: "Backend Developer",
    company: "CodeWorks",
    salary: "$10/hr",
    location: "Bangalore"
  },
  {
    title: "UI/UX Designer",
    company: "DesignHub",
    salary: "$6/hr",
    location: "Delhi"
  },
  {
    title: "Data Analyst",
    company: "DataCorp",
    salary: "$9/hr",
    location: "Mumbai"
  },
  {
    title: "Full Stack Developer",
    company: "DevNest", 
    salary: "$12/hr", 
    location: "Hyderabad" 
  },
  { 
    title: "Software Engineer", 
    company: "InnoTech", 
    salary: "$11/hr", 
    location: "Remote" 
  },
  { 
    title: "Mobile App Developer", 
    company: "Appify", 
    salary: "$10/hr", 
    location: "Delhi" 
  },
  { 
    title: "Machine Learning Engineer", 
    company: "AI Labs", 
    salary: "$15/hr", 
    location: "Bangalore" 
  },
  
];

const container = document.getElementById("jobContainer");

jobs.forEach(job => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="title">${job.title}</div>
    <div class="company">${job.company}</div>
    <div class="salary">${job.salary}</div>
    <div class="location">📍 ${job.location}</div>
    <button onclick="apply('${job.title}')">Apply Now</button>
  `;

  container.appendChild(card);
});

function apply(title) {
  alert("Applied for " + title);
}