import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiUser,
  FiBook,
  FiAward,
  FiMapPin,
  FiCalendar,
  FiCode,
  FiDatabase,
  FiTrendingUp,
  FiTarget,
} from "react-icons/fi";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const education = [
    {
      degree: "Bachelor of Technology in Data Science",
      institution: "Marwadi University",
      duration: "2021 - 2025",
      description:
        "Currently in 5th Semester (3rd Year), focusing on data analysis, machine learning, and statistical modeling.",
      gpa: "8.5/10",
    },
  ];

  const experience = [
    {
      title: "Data Science Intern",
      company: "TechCorp Solutions",
      duration: "June 2023 - August 2023",
      description:
        "Worked on customer segmentation projects using machine learning algorithms. Developed predictive models with 85% accuracy.",
      technologies: ["Python", "Scikit-learn", "Pandas", "SQL"],
    },
    {
      title: "Web Development Intern",
      company: "Digital Innovations",
      duration: "January 2023 - March 2023",
      description:
        "Built responsive web applications using modern technologies. Collaborated with cross-functional teams.",
      technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    },
  ];

  const achievements = [
    {
      title: "Data Science Certification",
      issuer: "Coursera",
      year: "2023",
      description: "Machine Learning Specialization by Stanford University",
    },
    {
      title: "Python Programming",
      issuer: "Udemy",
      year: "2023",
      description: "Complete Python Bootcamp for Data Science",
    },
    {
      title: "Web Development",
      issuer: "freeCodeCamp",
      year: "2022",
      description: "Full Stack Web Development Certification",
    },
    {
      title: "SQL Mastery",
      issuer: "DataCamp",
      year: "2022",
      description: "SQL for Data Science Track",
    },
  ];

  const interests = [
    "Machine Learning & AI",
    "Data Visualization",
    "Web Development",
    "Statistical Analysis",
    "Big Data Processing",
    "Cloud Computing",
  ];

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
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              I'm a passionate Data Science student at Marwadi University,
              currently in my 5th semester. I love turning complex data into
              meaningful insights and building intelligent solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Personal Info Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-secondary-800 mb-6">
                Who I Am
              </h2>
              <div className="space-y-4">
                <p className="text-secondary-600 leading-relaxed">
                  I'm a dedicated Data Science student with a strong passion for
                  technology and innovation. Currently pursuing my Bachelor's
                  degree at Marwadi University, I've developed expertise in
                  machine learning, data analysis, and web development.
                </p>
                <p className="text-secondary-600 leading-relaxed">
                  My journey in technology began with curiosity about how data
                  can drive decisions and create value. Since then, I've worked
                  on various projects ranging from data analysis dashboards to
                  machine learning models, always striving to learn new
                  technologies and methodologies.
                </p>
                <p className="text-secondary-600 leading-relaxed">
                  I believe in the power of data to solve real-world problems
                  and am constantly exploring new ways to leverage technology
                  for positive impact. When I'm not coding or analyzing data,
                  you can find me exploring new technologies, participating in
                  hackathons, or contributing to open-source projects.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <FiUser className="w-5 h-5" />
                    <span>Data Science Student</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiBook className="w-5 h-5" />
                    <span>5th Semester, 3rd Year</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiMapPin className="w-5 h-5" />
                    <span>Marwadi University</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiCalendar className="w-5 h-5" />
                    <span>Expected Graduation: 2025</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiAward className="w-5 h-5" />
                    <span>GPA: 8.5/10</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">
                Education
              </h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">
                My academic journey in Data Science and Technology
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="card p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-secondary-800">
                        {edu.degree}
                      </h3>
                      <p className="text-primary-600 font-medium">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <p className="text-secondary-600">{edu.duration}</p>
                      <p className="text-sm text-secondary-500">
                        GPA: {edu.gpa}
                      </p>
                    </div>
                  </div>
                  <p className="text-secondary-600">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">
                Experience
              </h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">
                My professional journey and internships
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="card p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-secondary-800">
                        {exp.title}
                      </h3>
                      <p className="text-primary-600 font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-sm text-secondary-500 bg-secondary-100 px-3 py-1 rounded-full">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-secondary-600 mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">
                Certifications & Achievements
              </h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">
                Professional certifications and recognitions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="card p-6 text-center"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiAward className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-primary-600 font-medium mb-2">
                    {achievement.issuer}
                  </p>
                  <p className="text-sm text-secondary-500 mb-2">
                    {achievement.year}
                  </p>
                  <p className="text-sm text-secondary-600">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">
                Areas of Interest
              </h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">
                Technologies and domains that excite me
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-4 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FiTarget className="w-5 h-5 text-primary-600" />
                  </div>
                  <p className="text-sm font-medium text-secondary-800">
                    {interest}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
