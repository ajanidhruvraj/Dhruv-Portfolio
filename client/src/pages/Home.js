import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiArrowRight,
  FiGithub,
  FiExternalLink,
  FiCode,
  FiDatabase,
  FiTrendingUp,
  FiAward,
  FiMail,
} from "react-icons/fi";

const Home = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const featuredProjects = [
    {
      id: 1,
      title: "Data Analysis Dashboard",
      description:
        "A comprehensive dashboard for analyzing sales data using Python, Pandas, and Plotly.",
      technologies: ["Python", "Pandas", "Plotly", "SQL"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/data-dashboard",
      live: "https://data-dashboard-demo.vercel.app",
      category: "Data Science",
    },
    {
      id: 2,
      title: "Machine Learning Model",
      description:
        "Customer segmentation model using K-means algorithm and scikit-learn.",
      technologies: ["Python", "Scikit-learn", "NumPy", "Matplotlib"],
      image:
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/customer-segmentation",
      live: null,
      category: "Machine Learning",
    },
    {
      id: 3,
      title: "E-commerce Analytics",
      description:
        "Full-stack analytics platform with real-time data visualization.",
      technologies: ["React", "Node.js", "MongoDB", "Python"],
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/ecommerce-analytics",
      live: "https://ecommerce-analytics.vercel.app",
      category: "Full Stack",
    },
  ];

  const stats = [
    { icon: FiCode, label: "Projects", value: "6+" },
    { icon: FiDatabase, label: "Technologies", value: "15+" },
    { icon: FiTrendingUp, label: "Experience", value: "2+ Years" },
    { icon: FiAward, label: "Certifications", value: "5+" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredProjects.length]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                <span className="gradient-text">Data Science</span>
                <br />
                <span className="text-secondary-800">Student & Developer</span>
              </h1>
              <p className="text-xl md:text-2xl text-secondary-600 max-w-3xl mx-auto">
                Passionate about turning data into insights and building
                intelligent solutions. Currently pursuing Data Science at
                Marwadi University.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/projects"
                className="btn-primary flex items-center space-x-2"
              >
                <span>View My Work</span>
                <FiArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary flex items-center space-x-2"
              >
                <FiMail className="w-5 h-5" />
                <span>Get In Touch</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-secondary-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-secondary-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-800">
                    {stat.value}
                  </h3>
                  <p className="text-secondary-600">{stat.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-4xl font-bold text-secondary-800">
              Featured Projects
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Here are some of my recent projects showcasing my skills in data
              science and web development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="card overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-primary-400 transition-colors"
                      >
                        <FiGithub className="w-6 h-6" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-primary-400 transition-colors"
                      >
                        <FiExternalLink className="w-6 h-6" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary-600">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-800 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-secondary-600 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              to="/projects"
              className="btn-primary flex items-center space-x-2 mx-auto w-fit"
            >
              <span>View All Projects</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold">Ready to Work Together?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, interesting
              projects, or creative ideas. Let's connect and build something
              amazing together!
            </p>
            <Link
              to="/contact"
              className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center space-x-2"
            >
              <FiMail className="w-5 h-5" />
              <span>Get In Touch</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
