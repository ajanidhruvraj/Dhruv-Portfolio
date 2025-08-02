const express = require('express');
const router = express.Router();

// Sample projects data
const projects = [
  {
    id: 1,
    title: "Data Analysis Dashboard",
    description: "A comprehensive dashboard for analyzing sales data using Python, Pandas, and Plotly. Features interactive visualizations and real-time data processing.",
    technologies: ["Python", "Pandas", "Plotly", "SQL", "Jupyter"],
    image: "/images/project1.jpg",
    github: "https://github.com/yourusername/data-dashboard",
    live: "https://data-dashboard-demo.vercel.app",
    category: "Data Science"
  },
  {
    id: 2,
    title: "Machine Learning Model for Customer Segmentation",
    description: "Developed a clustering model to segment customers based on purchasing behavior using K-means algorithm and scikit-learn.",
    technologies: ["Python", "Scikit-learn", "NumPy", "Matplotlib", "Jupyter"],
    image: "/images/project2.jpg",
    github: "https://github.com/yourusername/customer-segmentation",
    live: null,
    category: "Machine Learning"
  },
  {
    id: 3,
    title: "E-commerce Analytics Platform",
    description: "Built a full-stack analytics platform for e-commerce businesses with real-time data visualization and predictive analytics.",
    technologies: ["React", "Node.js", "MongoDB", "Python", "TensorFlow"],
    image: "/images/project3.jpg",
    github: "https://github.com/yourusername/ecommerce-analytics",
    live: "https://ecommerce-analytics.vercel.app",
    category: "Full Stack"
  },
  {
    id: 4,
    title: "Weather Prediction Model",
    description: "Created a weather prediction model using historical data and time series analysis with 85% accuracy.",
    technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "Matplotlib"],
    image: "/images/project4.jpg",
    github: "https://github.com/yourusername/weather-prediction",
    live: null,
    category: "Machine Learning"
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "A responsive portfolio website built with modern web technologies showcasing my projects and skills.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Express.js", "MongoDB"],
    image: "/images/project5.jpg",
    github: "https://github.com/yourusername/portfolio",
    live: "https://your-portfolio.vercel.app",
    category: "Web Development"
  },
  {
    id: 6,
    title: "Stock Market Analysis Tool",
    description: "A comprehensive tool for analyzing stock market data with technical indicators and sentiment analysis.",
    technologies: ["Python", "Yahoo Finance API", "Pandas", "Plotly", "NLTK"],
    image: "/images/project6.jpg",
    github: "https://github.com/yourusername/stock-analysis",
    live: "https://stock-analysis-tool.vercel.app",
    category: "Data Science"
  }
];

// Get all projects
router.get('/', (req, res) => {
  res.json(projects);
});

// Get project by ID
router.get('/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }
  res.json(project);
});

// Get projects by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const filteredProjects = projects.filter(p => 
    p.category.toLowerCase() === category.toLowerCase()
  );
  res.json(filteredProjects);
});

module.exports = router; 