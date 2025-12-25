import React from 'react'
import { NavLink } from 'react-router-dom';
import './Projects.css'

const Projects = () => {

  const pro = 'Projects ';
  const pro1 = 'E-Commerce Website (React.js)';
  const pro2 = 'Income & Expense Tracker (HTML, CSS, JavaScript)';

  return (
    <>
      <div className="projects">
        <main>
          <h2 className="text-center">{pro}</h2>
          <h6 className="text-center text-secondary">
            Project I've worked & have been working 🚀
          </h6>
        </main>

        <section className="project-section">

          {/* ===== Project 1 ===== */}
          <div className="pro mt-4">
            <h4 className="pro-title ms-3"><b>{pro1}</b></h4>

            <p className="pro-description text-secondary mt-3">
          A responsive React.js e-commerce application enabling users to browse, search, and purchase products with a modern UI, secure authentication, and cart management.

            </p>

            <h5 className="mt-4 mb-3">Technologies Used</h5>
            <span className="tech-stack Python ms-3">React.js</span>
            <span className="tech-stack NumPy ms-3">Context API</span>
            <span className="tech-stack Tensorflow ms-3"> React Router</span><br /><br />
            <span className="tech-stack CNN ms-3">JavaScript (ES6)</span> <br /><br />
            <span className="tech-stack HTML ms-3">HTML</span>
            <span className="tech-stack CSS ms-3">CSS</span>
            <span className="tech-stack APIs ms-3">APIs</span>

            <h5 className="mt-4">Key Features</h5>
            <ul>
              <li className="text-secondary">Add to Cart & Cart Management</li>
              <li className="text-secondary">Fully Responsive Design (Mobile&Desktop)</li>
              <li className="text-secondary">Search and Filter Products</li>
            </ul>

            <button type="button" className="btn btn-primary project-link-btn">
              <NavLink
                to="https://github.com/VIGNESH20045?tab=overview&from=2025-11-01&to=2025-11-30"
                className="text-white"
                target="_blank"
                rel="noreferrer"
              >
                View project
              </NavLink>
            </button>
          </div>

          {/* ===== Project 2 ===== */}
          <div className="pro mt-4">
            <h4 className="pro-title ms-3"><b>{pro2}</b></h4>

            <p className="pro-description text-secondary mt-3">
              Created a dynamic web app to track income and expenses.
              Used DOM manipulation for real-time updates without page reloads. Added functionalities for adding, deleting, and calculating transactions dynamically.
            </p>

            <h5 className="mt-4 mb-3">Technologies Used</h5>
            <span className="tech-stack Python ms-3">Javascript</span>
            <span className="tech-stack jest ms-3">HTML</span>
            <span className="tech-stack NumPy ms-3">CSS</span><br /><br />

            <h5 className="mt-4">Key Features</h5>
            <ul>
              <li className="text-secondary">Add income and expense transactions</li>
              <li className="text-secondary">Edit and 🗑️ delete transactions</li>
              <li className="text-secondary">Automatic balance calculation</li>
              <li className="text-secondary">Add/update new content dynamically</li>
              <li className="text-secondary">Better user experience with theme</li>
              <li className="text-secondary">Run HTML, CSS, JS in-browser</li>
            </ul>

            <button type="button" className="btn btn-primary project-link-btn">
              <NavLink
                to="https://github.com/VIGNESH20045?tab=overview&from=2025-11-01&to=2025-11-30"
                className="text-white"
                target="_blank"
                rel="noreferrer"
              >
                View project
              </NavLink>
            </button>
          </div>

          {/* ===== Cool Projects Section ===== */}
          <div className="pro mt-4">
            <h4 className="text-center mb-3">Some Cool Projects</h4>

            <div className="cool-pro project-1">
              <p className="pro-title">
                CRUD Operations
                <a
                  href="https://user-crud-app-fawn.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="ms-5"
                >
                  Visit here
                </a>
              </p>
            </div>

            <div className="cool-pro project-2">
              <p className="pro-title">
                Dictionary App
                <a
                  href="https://dictionary-website-henna.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="ms-5"
                >
                  Visit here
                </a>
              </p>
            </div>

            <div className="cool-pro project-3">
              <p className="pro-title">
                To-Do List App
                <a
                  href="https://to-do-list-omega-two-76.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="ms-5"
                >
                  Visit here
                </a>
              </p>
            </div>

            <div className="cool-pro project-4">
              <p className="pro-title">
                Digital Wall Clock
                <a
                  href="https://logeshpandiyan.github.io/Clock/"
                  target="_blank"
                  rel="noreferrer"
                  className="ms-5"
                >
                  Visit here
                </a>
              </p>
            </div>

            <div className="cool-pro project-5">
              <p className="pro-title">
                Login Page
                <a
                  href="https://login-page-ten-sage.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="ms-5"
                >
                  Visit here
                </a>
              </p>
            </div>
          </div>

        </section>
      </div>
      <br />
    </>
  )
}

export default Projects
