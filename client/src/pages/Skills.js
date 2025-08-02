import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiCode,
  FiDatabase,
  FiTrendingUp,
  FiGlobe,
  FiBarChart,
  FiCpu,
  FiCloud,
  FiZap,
} from "react-icons/fi";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    { id: "all", name: "All Skills", icon: FiZap },
    { id: "programming", name: "Programming", icon: FiCode },
    { id: "data-science", name: "Data Science", icon: FiBarChart },
    { id: "machine-learning", name: "Machine Learning", icon: FiTrendingUp },
    { id: "databases", name: "Databases", icon: FiDatabase },
    { id: "web-dev", name: "Web Development", icon: FiGlobe },
    { id: "cloud", name: "Cloud & DevOps", icon: FiCloud },
    { id: "tools", name: "Tools & Others", icon: FiCpu },
  ];

  const skills = [
    // Programming Languages
    { name: "Python", level: 90, category: "programming", icon: "🐍" },
    { name: "JavaScript", level: 85, category: "programming", icon: "⚡" },
    { name: "Java", level: 75, category: "programming", icon: "☕" },
    { name: "C++", level: 70, category: "programming", icon: "⚙️" },
    { name: "SQL", level: 88, category: "programming", icon: "🗄️" },

    // Data Science
    { name: "Pandas", level: 92, category: "data-science", icon: "🐼" },
    { name: "NumPy", level: 88, category: "data-science", icon: "🔢" },
    { name: "Matplotlib", level: 85, category: "data-science", icon: "📊" },
    { name: "Plotly", level: 80, category: "data-science", icon: "📈" },
    { name: "Seaborn", level: 82, category: "data-science", icon: "🎨" },
    { name: "Jupyter", level: 90, category: "data-science", icon: "📓" },

    // Machine Learning
    {
      name: "Scikit-learn",
      level: 85,
      category: "machine-learning",
      icon: "🤖",
    },
    { name: "TensorFlow", level: 75, category: "machine-learning", icon: "🧠" },
    { name: "Keras", level: 70, category: "machine-learning", icon: "🔮" },
    { name: "OpenCV", level: 65, category: "machine-learning", icon: "👁️" },
    { name: "NLTK", level: 72, category: "machine-learning", icon: "📝" },

    // Databases
    { name: "MySQL", level: 85, category: "databases", icon: "🐬" },
    { name: "MongoDB", level: 80, category: "databases", icon: "🍃" },
    { name: "PostgreSQL", level: 75, category: "databases", icon: "🐘" },
    { name: "Redis", level: 65, category: "databases", icon: "🔴" },

    // Web Development
    { name: "React", level: 88, category: "web-dev", icon: "⚛️" },
    { name: "Node.js", level: 82, category: "web-dev", icon: "🟢" },
    { name: "Express.js", level: 80, category: "web-dev", icon: "🚂" },
    { name: "HTML/CSS", level: 90, category: "web-dev", icon: "🌐" },
    { name: "Tailwind CSS", level: 85, category: "web-dev", icon: "🎨" },
    { name: "Bootstrap", level: 80, category: "web-dev", icon: "🎯" },

    // Cloud & DevOps
    { name: "AWS", level: 70, category: "cloud", icon: "☁️" },
    { name: "Docker", level: 65, category: "cloud", icon: "🐳" },
    { name: "Git", level: 85, category: "cloud", icon: "📦" },
    { name: "GitHub", level: 90, category: "cloud", icon: "🐙" },

    // Tools & Others
    { name: "Excel", level: 88, category: "tools", icon: "📊" },
    { name: "Power BI", level: 75, category: "tools", icon: "📈" },
    { name: "Tableau", level: 70, category: "tools", icon: "📋" },
    { name: "R", level: 65, category: "tools", icon: "📊" },
    { name: "LaTeX", level: 60, category: "tools", icon: "📄" },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const SkillCard = ({ skill, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card p-6 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{skill.icon}</span>
          <h3 className="text-lg font-semibold text-secondary-800">
            {skill.name}
          </h3>
        </div>
        <span className="text-sm font-medium text-primary-600">
          {skill.level}%
        </span>
      </div>

      <div className="w-full bg-secondary-200 rounded-full h-2 mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1 }}
          className="bg-gradient-to-r from-primary-500 to-purple-500 h-2 rounded-full"
        />
      </div>

      <div className="flex justify-between text-xs text-secondary-500">
        <span>Beginner</span>
        <span>Expert</span>
      </div>
    </motion.div>
  );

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
              My <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills and expertise
              across various domains. From programming languages to specialized
              tools, here's what I bring to the table.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCode className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">5+</h3>
              <p className="text-secondary-600">Programming Languages</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiBarChart className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">6+</h3>
              <p className="text-secondary-600">Data Science Tools</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">5+</h3>
              <p className="text-secondary-600">ML Libraries</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800">6+</h3>
              <p className="text-secondary-600">Web Technologies</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">
                Skill Categories
              </h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">
                Filter skills by category to explore specific areas of expertise
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                      activeCategory === category.id
                        ? "bg-primary-600 text-white shadow-lg"
                        : "bg-white text-secondary-600 hover:bg-primary-50 hover:text-primary-600"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{category.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Grid */}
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
                {skillCategories.find((cat) => cat.id === activeCategory)
                  ?.name || "All Skills"}
              </h2>
              <p className="text-secondary-600">
                {filteredSkills.length} skills in this category
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skill Levels Explanation */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <h2 className="text-3xl font-bold text-secondary-800">
              Skill Proficiency Levels
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="card p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🟢</span>
                </div>
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  Advanced (80-100%)
                </h3>
                <p className="text-secondary-600 text-sm">
                  Extensive experience, can handle complex projects
                  independently
                </p>
              </div>
              <div className="card p-6 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🟡</span>
                </div>
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  Intermediate (60-79%)
                </h3>
                <p className="text-secondary-600 text-sm">
                  Good understanding, can work on projects with some guidance
                </p>
              </div>
              <div className="card p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔵</span>
                </div>
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  Learning (40-59%)
                </h3>
                <p className="text-secondary-600 text-sm">
                  Basic knowledge, actively learning and improving
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Continuous Learning */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold">Always Learning</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Technology evolves rapidly, and I'm committed to continuous
              learning. I'm always exploring new tools, frameworks, and
              methodologies to stay current and deliver the best solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">
                Currently Learning: Advanced ML
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">
                Next Goal: Deep Learning
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">
                Interest: AI/ML
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
