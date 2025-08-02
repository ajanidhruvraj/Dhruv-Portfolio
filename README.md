# Portfolio Web App

A beautiful, fully responsive portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and Tailwind CSS. Perfect for showcasing your projects, skills, and experience as a Data Science student or developer.

## 🚀 Features

- **Fully Responsive Design** - Works perfectly on all devices
- **Modern UI/UX** - Beautiful animations and smooth interactions
- **Interactive Components** - Dynamic project filtering, skill categorization
- **Contact Form** - Functional contact form with email integration
- **Multiple Pages** - Home, About, Projects, Skills, and Contact pages
- **SEO Optimized** - Meta tags and proper structure
- **Fast Performance** - Optimized for speed and user experience

## 🛠️ Tech Stack

### Frontend

- **React.js** - Modern UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Icons** - Beautiful icon library
- **React Router** - Client-side routing

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Nodemailer** - Email functionality
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
portfolio-webapp/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
├── routes/                 # API routes
│   ├── contact.js
│   └── projects.js
├── server.js              # Express server
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd portfolio-webapp
   ```

2. **Install server dependencies**

   ```bash
   npm install
   ```

3. **Install client dependencies**

   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   PORT=5000
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

5. **Run the development server**

   ```bash
   # Run both server and client
   npm run dev

   # Or run separately:
   # Terminal 1 - Server
   npm start

   # Terminal 2 - Client
   cd client && npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📝 Customization

### Personal Information

Update the following files with your information:

1. **Personal Details** - Update in `client/src/pages/About.js`
2. **Contact Information** - Update in `client/src/pages/Contact.js`
3. **Projects** - Update in `routes/projects.js`
4. **Skills** - Update in `client/src/pages/Skills.js`

### Styling

- Colors and theme: `client/tailwind.config.js`
- Global styles: `client/src/index.css`

### Email Configuration

To enable contact form functionality:

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password
3. Update the `.env` file with your credentials

## 🎨 Pages Overview

### Home Page

- Hero section with animated background
- Statistics overview
- Featured projects showcase
- Call-to-action section

### About Page

- Personal information
- Education details
- Experience timeline
- Certifications and achievements
- Areas of interest

### Projects Page

- Interactive project grid
- Search and filter functionality
- Project categories
- GitHub and live demo links

### Skills Page

- Categorized skills display
- Interactive skill levels
- Progress bars with animations
- Skill proficiency explanations

### Contact Page

- Contact form with validation
- Contact information cards
- Social media links
- FAQ section

## 🔧 Available Scripts

### Root Directory

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm run client` - Start React development server
- `npm run build` - Build React app for production
- `npm run install-client` - Install client dependencies

### Client Directory

- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🌐 Deployment

### Heroku Deployment

1. Create a Heroku account
2. Install Heroku CLI
3. Run the following commands:
   ```bash
   heroku create your-app-name
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `client/build`
3. Deploy

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:

- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🎯 Features for Data Science Students

- **Project Showcase** - Highlight data analysis and ML projects
- **Skills Display** - Showcase technical skills with proficiency levels
- **Education Section** - Display academic background
- **Contact Form** - Professional communication channel
- **Responsive Design** - Works on all devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [React Icons](https://react-icons.github.io/react-icons/) for beautiful icons
- [Unsplash](https://unsplash.com/) for placeholder images

## 📞 Support

If you have any questions or need help with customization, feel free to reach out!

---

**Note**: Remember to update all placeholder content (email addresses, social media links, project details) with your actual information before deploying.
