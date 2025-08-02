import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiGithub,
  FiExternalLink,
  FiSearch,
  FiFilter,
  FiCode,
  FiDatabase,
  FiTrendingUp,
  FiGlobe,
} from "react-icons/fi";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const categories = [
    "All",
    "Data Science",
    "Machine Learning",
    "Web Development",
    "Full Stack",
  ];

  const filterProjects = useCallback(() => {
    let filtered = projects;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          project.technologies.some((tech) =>
            tech.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (project) => project.category === selectedCategory
      );
    }

    setFilteredProjects(filtered);
  }, [projects, searchTerm, selectedCategory]);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, searchTerm, selectedCategory]);

  const fetchProjects = async () => {
    try {
      // For now, we'll use mock data since the API might not be set up
      const mockProjects = [
        {
          id: 1,
          title: "Data Analysis Dashboard",
          description:
            "A comprehensive dashboard for analyzing sales data using Python, Pandas, and Plotly. Features interactive visualizations and real-time data updates.",
          technologies: ["Python", "Pandas", "Plotly", "SQL", "Streamlit"],
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/data-dashboard",
          live: "https://data-dashboard-demo.vercel.app",
          category: "Data Science",
        },
        {
          id: 2,
          title: "Customer Segmentation Model",
          description:
            "Machine learning model for customer segmentation using K-means algorithm and scikit-learn. Includes data preprocessing and visualization.",
          technologies: [
            "Python",
            "Scikit-learn",
            "NumPy",
            "Matplotlib",
            "Seaborn",
          ],
          image:
            "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/customer-segmentation",
          live: null,
          category: "Machine Learning",
        },
        {
          id: 3,
          title: "E-commerce Analytics Platform",
          description:
            "Full-stack analytics platform with real-time data visualization, user tracking, and predictive analytics for e-commerce businesses.",
          technologies: ["React", "Node.js", "MongoDB", "Python", "TensorFlow"],
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/ecommerce-analytics",
          live: "https://ecommerce-analytics.vercel.app",
          category: "Full Stack",
        },
        {
          id: 4,
          title: "Stock Price Prediction",
          description:
            "Deep learning model for stock price prediction using LSTM networks. Includes historical data analysis and trend forecasting.",
          technologies: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy"],
          image:
            "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/stock-prediction",
          live: null,
          category: "Machine Learning",
        },
        {
          id: 5,
          title: "Portfolio Website",
          description:
            "Modern, responsive portfolio website built with React and Tailwind CSS. Features smooth animations and interactive components.",
          technologies: [
            "React",
            "Tailwind CSS",
            "Framer Motion",
            "JavaScript",
          ],
          image:
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/portfolio",
          live: "https://your-portfolio.vercel.app",
          category: "Web Development",
        },
        {
          id: 6,
          title: "Natural Language Processing Chatbot",
          description:
            "AI-powered chatbot using natural language processing for customer service automation and intelligent responses.",
          technologies: ["Python", "NLTK", "TensorFlow", "Flask", "NLP"],
          image:
            "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/nlp-chatbot",
          live: "https://chatbot-demo.vercel.app",
          category: "Machine Learning",
        },
        {
          id: 7,
          title: "Real-time Data Streaming",
          description:
            "Real-time data processing pipeline using Apache Kafka and Spark for handling large-scale streaming data.",
          technologies: ["Python", "Apache Kafka", "Spark", "Docker", "AWS"],
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&random=streaming",
          github: "https://github.com/yourusername/data-streaming",
          live: null,
          category: "Data Science",
        },
        {
          id: 8,
          title: "Image Recognition App",
          description:
            "Computer vision application for image classification using convolutional neural networks and transfer learning.",
          technologies: ["Python", "TensorFlow", "OpenCV", "Flask", "CNN"],
          image:
            "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&h=300&fit=crop&random=vision",
          github: "https://github.com/yourusername/image-recognition",
          live: "https://image-recognition-demo.vercel.app",
          category: "Machine Learning",
        },
        {
          id: 9,
          title: "Weather Forecasting API",
          description:
            "RESTful API for weather forecasting using machine learning models and historical weather data analysis.",
          technologies: [
            "Python",
            "FastAPI",
            "Scikit-learn",
            "PostgreSQL",
            "Docker",
          ],
          image:
            "https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/weather-api",
          live: "https://weather-api-docs.vercel.app",
          category: "Full Stack",
        },
        {
          id: 10,
          title: "Social Media Analytics",
          description:
            "Comprehensive analytics dashboard for social media data analysis with sentiment analysis and trend detection.",
          technologies: ["Python", "Pandas", "Plotly", "NLTK", "Streamlit"],
          image:
            "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/social-analytics",
          live: "https://social-analytics-demo.vercel.app",
          category: "Data Science",
        },
        {
          id: 11,
          title: "Task Management App",
          description:
            "Full-stack task management application with real-time updates, user authentication, and collaborative features.",
          technologies: ["React", "Node.js", "MongoDB", "Socket.io", "JWT"],
          image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
          github: "https://github.com/yourusername/task-manager",
          live: "https://task-manager-demo.vercel.app",
          category: "Web Development",
        },
        {
          id: 12,
          title: "Recommendation System",
          description:
            "Collaborative filtering recommendation system for e-commerce using matrix factorization and user behavior analysis.",
          technologies: ["Python", "Scikit-learn", "NumPy", "Pandas", "Flask"],
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop&random=recommendation",
          github: "https://github.com/yourusername/recommendation-system",
          live: null,
          category: "Machine Learning",
        },
      ];

      setProjects(mockProjects);
      setFilteredProjects(mockProjects);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setLoading(false);
    }
  };

  const ProjectCard = ({ project, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="card overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <div className="w-full h-48 bg-gradient-to-br from-secondary-100 to-secondary-200 animate-pulse"></div>
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&random=${project.id}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary-400 transition-colors p-2 bg-black/50 rounded-full"
            >
              <FiGithub className="w-6 h-6" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary-400 transition-colors p-2 bg-black/50 rounded-full"
            >
              <FiExternalLink className="w-6 h-6" />
            </a>
          )}
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary-600/90 backdrop-blur-sm text-white text-sm rounded-full font-medium shadow-lg">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-secondary-800 mb-2 group-hover:text-primary-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-secondary-600 mb-4 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-600 hover:text-primary-600 transition-colors"
              >
                <FiGithub className="w-5 h-5" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-600 hover:text-primary-600 transition-colors"
              >
                <FiExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-secondary-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-800">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              A collection of my work showcasing skills in data science, machine
              learning, and web development. Each project represents a unique
              challenge and learning experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Search and Filter Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center space-x-2">
                <FiFilter className="w-5 h-5 text-secondary-600" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between">
              <p className="text-secondary-600">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="text-primary-600 hover:text-primary-700 text-sm"
                >
                  Clear search
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center py-12"
            >
              <div className="w-24 h-24 bg-secondary-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiCode className="w-12 h-12 text-secondary-400" />
              </div>
              <h3 className="text-2xl font-semibold text-secondary-800 mb-2">
                No projects found
              </h3>
              <p className="text-secondary-600 max-w-md mx-auto">
                {searchTerm || selectedCategory !== "All"
                  ? "Try adjusting your search or filter criteria."
                  : "Projects are being loaded..."}
              </p>
              {(searchTerm || selectedCategory !== "All") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                  }}
                  className="mt-4 btn-primary"
                >
                  Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCode className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">
                {projects.length}
              </h3>
              <p className="text-secondary-600">Total Projects</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiDatabase className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">
                {projects.filter((p) => p.category === "Data Science").length}
              </h3>
              <p className="text-secondary-600">Data Science</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">
                {
                  projects.filter((p) => p.category === "Machine Learning")
                    .length
                }
              </h3>
              <p className="text-secondary-600">Machine Learning</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">
                {
                  projects.filter((p) => p.category === "Web Development")
                    .length
                }
              </h3>
              <p className="text-secondary-600">Web Development</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
