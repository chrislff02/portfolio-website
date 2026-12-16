import { useState } from "react";
import ProjectCard from "./ProjectCard";

// Project screenshots
import musicMatchImage from "../assets/projects/musicmatch.webp";
import netScopeImage from "../assets/projects/netscope.webp";
import algorithmVisualizerImage from "../assets/projects/algorithm-visualizer.webp";
import flappyBirdImage from "../assets/projects/flappy-bird-ai.webp";
import financeDashboardImage from "../assets/projects/personal-finance-dashboard.webp";

function Projects() {
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  return (
    <section className="projects" id="projects">
      {/* Section Command */}
      <p className="section-command">&gt; OPEN PROJECTS.DIR</p>

      {/* Project Grid */}
      <div className="projects-grid">
        {/* MusicMatch */}
        <ProjectCard
          number="01"
          title="MUSICMATCH.EXE"
          technologies="React / TypeScript / Node.js / Express / PostgreSQL / Prisma / Python"
          description="Full-stack music recommendation engine that combines content-based similarity & collaborative filtering over the Free Music Archive dataset."
          moreInfo={{
            overview:
              "MusicMatch is a full-stack music recommendation engine built with React, Node.js, PostgreSQL & Python. It provides personalized music recommendations based on user ratings, taste preferences, favorite artists/genres, content similarity & collaborative filtering over the Free Music Archive dataset. It includes bcrypt password hashing, JWT auth middleware, search, genre filtering & persistent 1–5 star ratings on a relational schema of users, artists, genres & songs.",

            challenges: [
              "Working within free-tier database hosting limits while making sure the deployed application remained usable over time",
              "Connecting the React frontend, Node.js/Express backend, PostgreSQL database & Python recommendation system",
              "Making sure ratings, favorite artists, favorite genres & onboarding preferences persist correctly for each user",
              "Combining content-based similarity & collaborative filtering into personalized recommendations",
              "Keeping recommendation results updated as users add new ratings & preferences",
            ],

            learned:
              "Built a full-stack recommendation system that connects user accounts, persistent database data, backend APIs & machine learning logic. I strengthened my understanding of recommendation systems, collaborative filtering, content similarity, React, TypeScript, Node.js, PostgreSQL & Python.",
          }}
          image={musicMatchImage}
          imageAlt="MusicMatch recommendations page showing match percentages for suggested songs"
          viewProject="https://musicmatch-eight.vercel.app/"
          githubUrl="https://github.com/chrislff02/music-recommendation-engine"
        />

        {/* NetScope */}
        <ProjectCard
          number="02"
          title="NETSCOPE.EXE"
          technologies="Python / FastAPI / Scapy / WebSockets / React / TypeScript"
          description="Real-time network traffic analyzer that captures live packets & PCAP files and streams results to a web dashboard over WebSockets."
          moreInfo={{
            overview:
              "NetScope is a network traffic analyzer that captures and analyzes packet data, then presents traffic statistics through a React and TypeScript dashboard. It supports live packet capture as well as saved PCAP data, with protocol breakdowns, traffic history, packet inspection & network activity summaries. Results stream to the dashboard over WebSockets, and the backend is covered by 87 passing automated tests.",

            challenges: [
              "Handling packet capture permissions on macOS & working with BPF device restrictions",
              "Parsing raw network packets into structured data for TCP, UDP, ICMP, IP addresses, ports, timestamps & packet sizes",
              "Connecting the Python/FastAPI backend with the React & TypeScript frontend",
              "Designing packet filtering, searching, pagination & packet detail views for the Packet Explorer",
              "Supporting both live capture data & saved PCAP data while keeping dashboard statistics consistent",
              "Bounding the live stream with a 500-packet queue that rejects overflow, validated under a 2,000-record load test",
            ],

            learned:
              "Built a full-stack network analysis application that connects low-level packet capture with a modern web interface. I strengthened my understanding of networking protocols, packet parsing, FastAPI, Scapy, React, TypeScript, API integration & presenting network data in a clear and usable way.",
          }}
          image={netScopeImage}
          imageAlt="NetScope dashboard with network traffic chart, protocol distribution and recent packets"
          githubUrl="https://github.com/chrislff02/NetScope"
        />

        {/* Premier League Predictor */}
        <ProjectCard
          number="03"
          title="PREMIER_LEAGUE_PREDICTOR.PY"
          technologies="Python / Pandas / scikit-learn"
          description="Random Forest model that predicts Premier League win/draw/loss outcomes with 46.3% accuracy, 3.7 points above a home-win baseline."
          moreInfo={{
            overview:
              "The Premier League Predictor is a machine learning project that uses historical match statistics & engineered team-form features to predict football match outcomes. A Random Forest classifier is trained on previous seasons, then evaluated on an unseen season, reaching 46.3% accuracy on 3-way win/draw/loss outcomes, a 3.7-point lift over always predicting a home win. Results are analyzed with confusion matrices & feature importance.",

            challenges: [
              "Organizing historical match data into consistent training & testing datasets",
              "Preventing test-season information from leaking into the training data",
              "Keeping feature columns consistent between training & prediction",
              "Evaluating the model on unseen data rather than data it had already learned from",
            ],

            learned:
              "Helped me better understand machine learning workflow, including preparing data, selecting features, training a model, evaluating predictions & interpreting feature importance. It also showed me how important proper train & test separation is when evaluating a model.",
          }}
          githubUrl="https://github.com/chrislff02/Premier-League-Predictor"
        />

        {/* Job Application Tracker */}
        <ProjectCard
          number="04"
          title="JOB_APPLICATION_TRACKER.WEB"
          technologies="React / TypeScript / Node.js / Express / PostgreSQL / Prisma"
          description="Full-stack job tracker with a drag-and-drop Kanban board & analytics for response rate, interview conversion & average response time."
          moreInfo={{
            overview:
              "The Job Application Tracker is a full-stack web application designed to help users organize & manage their job search. Users can create, edit & track applications across different stages on a drag-and-drop Kanban board, with search, filtering & pagination through a REST API. An analytics view shows response rate, interview conversion & average response time, and each user's data is kept isolated behind JWT authentication.",

            challenges: [
              "Designing a database structure for users, job applications, interviews, statuses & related application data",
              "Making authentication so every user securely accesses their own application information",
              "Connecting the React frontend with the Express backend & PostgreSQL database",
              "Keeping app status changes, dashboard statistics & application data synchronized",
              "Designing the project so features such as filtering, searching, analytics & interview tracking could work together cleanly",
            ],

            learned:
              "Designed & built a complete full-stack application from the database to the user interface, strengthening my understanding of React, TypeScript, Node.js, Express, PostgreSQL, API design, authentication, CRUD operations & organizing larger applications into reusable components and backend routes.",
          }}
          viewProject="https://job-application-tracker-silk-one.vercel.app/login"
          githubUrl="https://github.com/chrislff02/job-application-tracker"
        />

        {/* Additional Projects */}
        {showMoreProjects && (
          <>
            {/* Algorithm Visualizer */}
            <ProjectCard
              number="05"
              title="ALGORITHM_VISUALIZER.TSX"
              technologies="React / TypeScript / Vite / CSS"
              description="Interactive web application for visualizing common computer science algorithms step by step."
              moreInfo={{
                overview:
                  "The Algorithm Visualizer is an interactive application that demonstrates how common computer science algorithms operate step by step. Users can watch values being compared, moved & sorted while tracking statistics such as comparisons & swaps.",

                challenges: [
                  "Managing sorting animations while keeping React state synchronized",
                  "Allowing animation speed changes while an algorithm is already running",
                  "Creating different visual states for comparisons, pivots, minimum values, merge ranges & sorted elements",
                  "Making sure each algorithm correctly updates the visualization without interfering with user controls",
                ],

                learned:
                  "Reinforced my understanding of how sorting algorithms work internally rather than only focusing on their final output. It also gave me more experience with asynchronous JavaScript, React state management & turning algorithm operations into visual feedback.",
              }}
              image={algorithmVisualizerImage}
              imageAlt="Algorithm Visualizer running Quick Sort, with compared and pivot bars highlighted"
              viewProject="https://algorithm-visualizer-one-gamma.vercel.app/"
              githubUrl="https://github.com/chrislff02/algorithm-visualizer"
            />

            {/* Flappy Bird AI */}
            <ProjectCard
              number="06"
              title="FLAPPY_BIRD.AI"
              technologies="JavaScript / HTML / CSS / NEAT / Neural Networks"
              description="Flappy Bird-style game featuring human gameplay & an AI agent evolved using a custom NEAT implementation."
              moreInfo={{
                overview:
                  "Flappy Bird AI combines a playable Flappy Bird-style game with an AI agent trained through a custom implementation of NEAT. Instead of relying on fixed movement rules, neural networks evolve over multiple generations based on their performance.",

                challenges: [
                  "Designing a fitness system that appropriately rewards better-performing AI agents",
                  "Providing useful game information as inputs to the neural network",
                  "Managing multiple AI agents during training",
                  "Handling evolutionary concepts such as generations, selection & mutation",
                ],

                learned:
                  "Practical experience with neural networks & evolutionary algorithms. It helped me understand how an AI agent can improve through selection & mutation instead of relying entirely on explicitly programmed decisions.",
              }}
              image={flappyBirdImage}
              imageAlt="Flappy Bird AI training a population of birds with NEAT"
              viewProject="https://flappy-bird-ai-seven.vercel.app/"
              githubUrl="https://github.com/chrislff02/flappy-bird-ai"
            />

            {/* Personal Finance Dashboard */}
            <ProjectCard
              number="07"
              title="PERSONAL_FINANCE_DASHBOARD.APP"
              technologies="TypeScript / Python / CSS / JavaScript / HTML"
              description="Full-stack finance dashboard for tracking transactions, spending & financial trends."
              moreInfo={{
                overview:
                  "The Personal Finance Dashboard is a full-stack application for recording transactions & analyzing personal spending. Users can organize their financial activity & view information that helps identify spending patterns & financial trends.",

                challenges: [
                  "Connecting the frontend & backend portions of the application",
                  "Designing how transaction data should be stored & retrieved",
                  "Keeping financial calculations synchronized when transactions are added/changed",
                  "Turning transaction data into useful summaries & visual information",
                ],

                learned:
                  "More experience building an application across both the frontend & backend. I learned more about designing APIs, handling application data, connecting different technologies together & presenting raw data in a useful way.",
              }}
              image={financeDashboardImage}
              imageAlt="Personal Finance Dashboard showing income, expenses and a monthly spending chart"
              viewProject="https://personal-finance-dashboard-iota-six.vercel.app/"
              githubUrl="https://github.com/chrislff02/personal-finance-dashboard"
            />
          </>
        )}
      </div>

      {/* Show More / Show Less Button */}
      <div className="projects-toggle">
        <button
          type="button"
          className="retro-button"
          onClick={() => setShowMoreProjects(!showMoreProjects)}
        >
          {showMoreProjects ? "SHOW LESS" : "VIEW MORE PROJECTS"}
        </button>
      </div>
    </section>
  );
}

export default Projects;
