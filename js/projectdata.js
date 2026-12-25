const projects = {
  "autodeploy-z": {
    title: "AutoDeployZ (Automated DevOps CI/CD Platform)",
    category: "DevOps • CI/CD • Cloud",

    description: `
    <h4>1. Description</h4>
    <p>
      AutoDeployZ is a modern DevOps dashboard designed to visualize and
      organize the software delivery lifecycle. It provides a centralized
      interface for exploring CI/CD pipelines, deployments, infrastructure,
      security, monitoring, and DevOps toolchain workflows.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Modern software delivery involves multiple tools for source control,
      continuous integration, containerization, security scanning, infrastructure
      provisioning, and deployment. Managing these stages separately can make
      it difficult to understand the overall workflow. AutoDeployZ brings these
      DevOps activities together in a unified dashboard.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>🚀 Centralized DevOps dashboard</li>
      <li>🔄 CI/CD pipeline visualization</li>
      <li>📦 Deployment management interface</li>
      <li>🏗️ Infrastructure management dashboard</li>
      <li>🔐 Security scanning workflow visualization</li>
      <li>🐳 Docker containerization workflow</li>
      <li>☸️ Kubernetes orchestration concepts</li>
      <li>⚙️ Terraform and Ansible toolchain integration concepts</li>
      <li>📊 Deployment analytics and monitoring interface</li>
      <li>🛠️ Interactive DevOps toolchain designer</li>
      <li>🎨 Modern dark-themed dashboard UI</li>
      <li>📱 Responsive user interface</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>React.js</li>
      <li>JavaScript</li>
      <li>Vite</li>
      <li>CSS</li>
      <li>React Flow (@xyflow/react)</li>
      <li>Lucide React</li>
      <li>Git & GitHub</li>
      <li>Vercel</li>
    </ul>

    <h4>5. DevOps Toolchain</h4>
    <ul>
      <li>Git and GitHub — Source Control</li>
      <li>Jenkins — Continuous Integration and Delivery</li>
      <li>Docker — Containerization</li>
      <li>Trivy — Container and Dependency Security Scanning</li>
      <li>Terraform — Infrastructure as Code</li>
      <li>Ansible — Configuration Management</li>
      <li>Kubernetes — Container Orchestration</li>
      <li>Prometheus and Grafana — Monitoring Concepts</li>
    </ul>

    <h4>6. Workflow / Approach</h4>
    <ul>
      <li>Organize source code using Git and GitHub</li>
      <li>Represent CI/CD automation through Jenkins pipeline stages</li>
      <li>Visualize build and testing stages</li>
      <li>Represent security scanning with Trivy</li>
      <li>Include Docker image creation in the delivery workflow</li>
      <li>Visualize infrastructure provisioning with Terraform</li>
      <li>Represent configuration management using Ansible</li>
      <li>Include Kubernetes deployment and monitoring stages</li>
      <li>Present the workflow through an interactive dashboard</li>
    </ul>

    <h4>7. Project Highlights</h4>
    <ul>
      <li>Developed a centralized interface for visualizing DevOps workflows</li>
      <li>Designed separate dashboard pages for deployments, pipelines,
          infrastructure, security, monitoring, and toolchain management</li>
      <li>Built an interactive toolchain visualization using React Flow</li>
      <li>Designed reusable UI components and responsive dashboard layouts</li>
      <li>Organized multiple DevOps lifecycle stages in a single interface</li>
    </ul>

    <p>
      <strong>Implementation Note:</strong>
      Dashboard visualizations and demo controls do not automatically execute
      real CI/CD pipelines or connect to live infrastructure. Actual Jenkins,
      Docker, Kubernetes, Terraform, Ansible, security scanning, and monitoring
      operations require their respective integrations to be configured.
    </p>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/AutoDeployZ"
         target="_blank" rel="noopener noreferrer">
        View Repository 🚀
      </a>
      <br><br>

      Live Demo:
      <a href="https://auto-deploy-z.vercel.app/"
         target="_blank" rel="noopener noreferrer">
        Open AutoDeployZ
      </a>
    </p>
  `,
  },
  "surety-insurance-management": {
    title: "Surety (Insurance Management Platform)",
    category: "Full-Stack • Django • Cloud",

    description: `
    <h4>1. Description</h4>
    <p>
      Surety is a full-stack insurance management web application designed to
      streamline policy discovery, online applications, and approval workflows.
      It connects customers with coverage options while giving administrators
      a centralized dashboard to manage policies, customers, and statuses.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Traditional insurance onboarding and policy administration often rely on
      fragmented forms, manual tracking, and disconnected records. Surety
      brings browsing, applications, approval states, and database management
      together in one cohesive Django platform.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>📋 Policy browsing and discovery interface</li>
      <li>📝 Streamlined online policy application flow</li>
      <li>🔄 Application status and approval tracking</li>
      <li>👨‍💼 Customer and policy management via Django Admin</li>
      <li>🔐 Superuser authentication and role-based access</li>
      <li>🎨 High-contrast editorial landing UI and certificate visual</li>
      <li>📦 Static asset serving with WhiteNoise</li>
      <li>🗄️ Flexible SQLite local / PostgreSQL production database setup</li>
      <li>🚀 Blueprint-ready cloud deployment configuration</li>
      <li>📱 Responsive layout across desktop and mobile views</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>Python 3.13</li>
      <li>Django 5.2</li>
      <li>HTML5 &amp; CSS3</li>
      <li>JavaScript</li>
      <li>WhiteNoise</li>
      <li>Gunicorn</li>
      <li>dj-database-url &amp; psycopg</li>
      <li>Pillow</li>
      <li>Git &amp; GitHub</li>
      <li>Render</li>
    </ul>

    <h4>5. System Architecture &amp; Tooling</h4>
    <ul>
      <li>Django MVT — Views, Templates, ORM Models, and Admin</li>
      <li>Customer &amp; Insurance Apps — Domain models and workflows</li>
      <li>PostgreSQL (<code>surety-db</code>) — Production relational storage</li>
      <li>WhiteNoise — Production static file compression and serving</li>
      <li>Gunicorn — WSGI application server</li>
      <li><code>render.yaml</code> &amp; <code>build.sh</code> — Automated Render Blueprint provisioning</li>
    </ul>

    <h4>6. Workflow / Approach</h4>
    <ul>
      <li>Apply Django migrations for auth, customer, insurance, and session models</li>
      <li>Serve static assets locally with <code>collectstatic</code> and in production via WhiteNoise</li>
      <li>Provision database and web service together using the Render Blueprint</li>
      <li>Create and manage staff/superuser credentials for admin oversight</li>
      <li>Review, update, and track customer policy applications</li>
    </ul>

    <h4>7. Project Highlights</h4>
    <ul>
      <li>Built a full-stack Django insurance portal with a distinct Surety brand identity</li>
      <li>Configured environment-driven database and static asset handling for cloud hosting</li>
      <li>Set up reproducible deployment with <code>render.yaml</code> and Gunicorn</li>
      <li>Structured admin workflows for managing customers, policies, and approvals</li>
    </ul>

    <p>
      <strong>Implementation Note:</strong>
      Local development defaults to Django's built-in server and SQLite/env
      configuration. Production deployments require setting <code>DEBUG=0</code>,
      a strong <code>SECRET_KEY</code>, <code>ALLOWED_HOSTS</code>, and a managed
      PostgreSQL database.
    </p>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/Surety-insurance-management"
         target="_blank" rel="noopener noreferrer">
        View Repository 🚀
      </a>
      <br><br>

      Live Demo:
      <a href="https://surety-insurance.onrender.com/"
         target="_blank" rel="noopener noreferrer">
        Open Surety
      </a>
    </p>
  `,
  },
  "ai-pdf-assistant": {
    title: "AI PDF Assistant (LLM-Powered Document Analyzer)",
    category: "NLP • LLM",

    description: `
    <h4>1. Description</h4>
    <p>
      End-to-end AI application that allows users to upload PDF documents,
      generate summaries, and ask context-aware questions using Large Language Models.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Reading lengthy PDF documents and extracting important information
      manually can be time-consuming. This project helps users quickly
      understand documents through AI-powered summarization and Q&A.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>📄 Upload PDF documents</li>
      <li>🤖 AI-powered question answering</li>
      <li>📋 Automatic document summarization</li>
      <li>💬 Conversational chat interface</li>
      <li>⚡ Fast responses using Groq LLM</li>
      <li>🌐 Fully deployable web application</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>Python</li>
      <li>Streamlit</li>
      <li>Groq API</li>
      <li>Llama 3.3 70B</li>
      <li>PyPDF</li>
      <li>Git & GitHub</li>
      <li>Streamlit Cloud</li>
    </ul>

    <h4>5. Dataset</h4>
    <p>
      Dataset: User-uploaded PDF Documents<br>
      Source: Dynamic user-provided documents
    </p>

    <h4>6. Model / Approach</h4>
    <ul>
      <li>Extract text from PDFs using PyPDF</li>
      <li>Preprocess document content</li>
      <li>Send context to Llama 3.3 via Groq API</li>
      <li>Generate summaries and answers</li>
      <li>Maintain chat history using Streamlit Session State</li>
    </ul>

    <h4>7. Results</h4>
    <ul>
      <li>Successfully analyzes uploaded PDFs</li>
      <li>Generates accurate summaries</li>
      <li>Provides context-aware responses</li>
      <li>Fast inference using Groq infrastructure</li>
      <li>Deployed as a public web application</li>
    </ul>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/Ai-PDF-Assistant" target="_blank">
      View Repository🗃️🗃️
      </a>
      <br><br>

      Live Demo:
      <a href="https://ai-pdf-assistant-kk76ju58bbxhva4qktpvcz.streamlit.app/" target="_blank">
      Open Application
      </a>
    </p>
    `,
  },
  "credit-card-fraud-detection": {
    title: "💳 Credit Card Fraud Detection (AI-Powered Fraud Analytics)",
    category: "Machine Learning • Classification",

    description: `
  <h4>1. Description</h4>
  <p>
    AI-powered credit card fraud detection platform that uses machine learning
    to analyze transaction data, estimate fraud probability, and identify
    potentially fraudulent transactions through an interactive web dashboard.
  </p>

  <h4>2. Problem Statement</h4>
  <p>
    Credit card fraud detection is challenging because fraudulent transactions
    represent only a very small portion of total transactions. This project
    applies machine learning to detect suspicious transactions while handling
    highly imbalanced transaction data.
  </p>

  <h4>3. Features</h4>
  <ul>
    <li>🤖 XGBoost-powered fraud detection</li>
    <li>🔍 Real-time transaction analysis</li>
    <li>⚠️ Fraud probability and risk assessment</li>
    <li>🎲 Demo transaction generator</li>
    <li>📊 Interactive analytics dashboard</li>
    <li>📈 Fraud probability trend visualization</li>
    <li>🧾 Session-based detection history</li>
    <li>📂 CSV dataset analyzer</li>
    <li>📥 Sample dataset downloads</li>
    <li>🖥️ Interactive ML dashboard</li>
    <li>📱 Responsive fintech interface</li>
  </ul>

  <h4>4. Tech Stack</h4>
  <ul>
    <li>React.js</li>
    <li>JavaScript</li>
    <li>Tailwind CSS</li>
    <li>Framer Motion</li>
    <li>Recharts</li>
    <li>Lucide React</li>
    <li>Axios</li>
    <li>React Router</li>
    <li>Python</li>
    <li>FastAPI</li>
    <li>Uvicorn</li>
    <li>Pydantic</li>
    <li>XGBoost</li>
    <li>Scikit-learn</li>
    <li>NumPy</li>
    <li>Pandas</li>
    <li>Joblib</li>
    <li>Git & GitHub</li>
    <li>Vercel</li>
    <li>Render</li>
  </ul>

  <h4>5. Dataset</h4>
  <p>
    Dataset: Credit Card Fraud Detection Dataset<br>
    Total Transactions: 284,807<br>
    Fraudulent Transactions: 492<br>
    Legitimate Transactions: 284,315<br>
    Input Features: 30 + target class<br>
    Fraud Rate: Approximately 0.17%
  </p>

  <p>
    Source:
    <a href="https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud"
       target="_blank">
      Kaggle - Credit Card Fraud Detection
    </a>
  </p>

  <h4>6. Model / Approach</h4>
  <ul>
    <li>Preprocess and analyze highly imbalanced transaction data</li>
    <li>Evaluate Logistic Regression, Random Forest, and XGBoost</li>
    <li>Incorporate class weighting during model training</li>
    <li>Use XGBoost for final fraud classification</li>
    <li>Generate fraud probability for each transaction</li>
    <li>Convert prediction probability into LOW, MEDIUM, and HIGH risk levels</li>
    <li>Expose prediction functionality through FastAPI REST APIs</li>
    <li>Display results through a React-based dashboard</li>
  </ul>

  <h4>7. Results</h4>
  <ul>
    <li>XGBoost ROC-AUC: <strong>0.9826</strong></li>
    <li>XGBoost PR-AUC: <strong>0.8795</strong></li>
    <li>XGBoost Precision: <strong>0.86</strong></li>
    <li>XGBoost Recall: <strong>0.85</strong></li>
    <li>XGBoost F1-Score: <strong>0.86</strong></li>
    <li>Successfully analyzes transaction-level fraud risk</li>
    <li>Provides interactive model and dataset analytics</li>
    <li>Supports CSV-based dataset analysis</li>
    <li>Deployed as a full-stack web application</li>
  </ul>

  <h4>8. Links</h4>
  <p>
    GitHub:
    <a href="https://github.com/Raneesh-69/credit-card-fraud-detection"
       target="_blank">
      View Repository 🗃️
    </a>
    <br><br>

    Live Demo:
    <a href="https://frontend-ivory-two-40.vercel.app/"
       target="_blank">
      Open Application 🚀
    </a>
  </p>
  `,
  },
  "focus-flow": {
    title: "FocusFlow (AI-Powered Productivity & Focus Management Platform)",
    category: "Productivity • Full Stack • AI",

    description: `
<h4>1. Description</h4>
<p>
  FocusFlow is an AI-powered productivity and focus management platform
  designed to help users organize tasks, maintain concentration, track
  productivity, and improve their daily workflow through intelligent
  planning, focus sessions, analytics, and personalized insights.
</p>

<h4>2. Problem Statement</h4>
<p>
  Managing tasks, priorities, deadlines, focus time, and productivity
  across multiple applications can be inefficient and difficult to track.
  FocusFlow provides a centralized workspace where users can manage their
  work, maintain focused sessions, monitor progress, and understand their
  productivity patterns through interactive analytics.
</p>

<h4>3. Features</h4>
<ul>
  <li>📋 Smart task creation and management</li>
  <li>🎯 Focus sessions for distraction-free work</li>
  <li>⏱️ Focus time tracking</li>
  <li>📊 Interactive productivity analytics</li>
  <li>📈 Performance and productivity insights</li>
  <li>📅 Daily productivity dashboard</li>
  <li>🔥 Productivity streak tracking</li>
  <li>⭐ Task priority and deadline management</li>
  <li>🧠 AI-powered productivity assistance</li>
  <li>🔔 Smart productivity notifications</li>
  <li>👤 Secure user authentication</li>
  <li>⚙️ Personalized settings and preferences</li>
  <li>📱 Responsive design for desktop, tablet, and mobile</li>
  <li>✨ Modern animations, transitions, hover effects, and interactive UI</li>
  <li>🌐 Fully deployed full-stack web application</li>
</ul>

<h4>4. Tech Stack</h4>
<ul>
  <li>React.js</li>
  <li>JavaScript</li>
  <li>HTML5</li>
  <li>CSS3</li>
  <li>React Router</li>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>REST APIs</li>
  <li>MongoDB</li>
  <li>Data Visualization / Charting Libraries</li>
  <li>AI-powered productivity analysis</li>
  <li>Git & GitHub</li>
  <li>Vercel</li>
  <li>Render</li>
</ul>

<h4>5. Dataset</h4>
<p>
  Dataset: User-generated productivity data<br>
  Source: Dynamic data generated from tasks, focus sessions,
  completion history, priorities, schedules, and productivity activity.
</p>

<h4>6. Model / Approach</h4>
<ul>
  <li>Developed a component-based frontend using React.js</li>
  <li>Implemented client-side navigation using React Router</li>
  <li>Built RESTful backend services using Node.js and Express.js</li>
  <li>Used MongoDB for persistent storage of users, tasks, sessions, and productivity data</li>
  <li>Implemented user authentication and personalized user workflows</li>
  <li>Developed task creation, updating, completion, deletion, and priority management</li>
  <li>Implemented dedicated focus sessions with time tracking</li>
  <li>Collected productivity activity for analytics and performance analysis</li>
  <li>Generated productivity statistics, trends, streaks, and completion metrics</li>
  <li>Integrated AI-powered concepts for task analysis, prioritization, and productivity recommendations</li>
  <li>Visualized productivity data using interactive charts and dashboard components</li>
  <li>Designed a responsive interface with modern animations and transitions</li>
</ul>

<h4>7. Results</h4>
<ul>
  <li>Successfully provides centralized task and productivity management</li>
  <li>Enables users to conduct and track focused work sessions</li>
  <li>Tracks task completion, focus time, priorities, and productivity streaks</li>
  <li>Provides interactive productivity analytics and performance insights</li>
  <li>Supports personalized productivity workflows and settings</li>
  <li>Combines task management, focus tracking, scheduling, analytics, and AI-powered productivity features</li>
  <li>Responsive across modern desktop and mobile devices</li>
  <li>Implemented as a scalable full-stack web application</li>
  <li>Successfully deployed as a live web application</li>
</ul>

<h4>8. Links</h4>
<p>
  GitHub:
  <a href="https://github.com/Raneesh-69/FocusFlow" target="_blank">
  View Repository 🗃️
  </a>
  <br><br>

  Live Demo:
  <a href="https://focus-flow-two-mu.vercel.app/login" target="_blank">
  Open Application 🚀
  </a>
</p>
`,
  },
  "mask-vs-no-mask": {
    title: "Mask vs No Mask Detection",
    category: "Computer Vision • Classification",
    description: `
    <h4>1. Description</h4>
    <p>
      End-to-end computer vision project that detects whether a person is wearing a face mask using deep learning.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Monitoring mask usage manually is inefficient and error-prone, especially in crowded public places.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>📸 Upload images for analysis</li>
      <li>🔍 Real-time face detection</li>
      <li>🛡️ Mask vs No Mask classification</li>
      <li>📊 Simple UI for easy usage</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>Python</li>
      <li>NumPy</li>
      <li>Pandas</li>
      <li>TensorFlow/Keras</li>
      <li>OpenCV</li>
      <li>Flask/Streamlit</li>
    </ul>

    <h4>5. Dataset</h4>
    <p>
      Dataset: Face Mask Detection Dataset<br>
      Source: Kaggle Face Mask Dataset
    </p>

    <h4>6. Model / Approach</h4>
    <ul>
      <li>Image preprocessing and resizing</li>
      <li>Face detection using OpenCV</li>
      <li>CNN model for classification</li>
      <li>Trained on mask/no-mask images</li>
      <li>Prediction based on trained weights</li>
    </ul>

    <h4>7. Results</h4>
    <ul>
      <li>Accurately detects faces in images</li>
      <li>Classifies mask vs no-mask with high accuracy</li>
      <li>Provides real-time prediction output</li>
    </ul>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/Face_Mask" target="_blank">
      View Repository🗃️🗃️
      </a>
      <br><br>

      Live Demo:
      <a href="https://facemaskr.netlify.app//" target="_blank">
      Open Application
      </a>
    </p>`,
  },
  "iris-prediction": {
    title: "Iris Flower Prediction System (ML Classification App)",
    category: "ML • Classification",
    description: `
    <h4>1. Description</h4>
    <p>
      Machine learning model that predicts iris flower species based on input features with a simple web interface.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Classifying iris species manually based on measurements is time-consuming and prone to errors.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>📊 Input form for entering flower measurements</li>
      <li>🔍 Real-time prediction output</li>
      <li>🛡️ Accurate classification of iris species</li>
      <li>🌐 User-friendly web interface</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>Python</li>
      <li>Pandas</li>
      <li>NumPy</li>
      <li>Scikit-learn</li>
      <li>Flask/Streamlit</li>
    </ul>

    <h4>5. Dataset</h4>
    <p>
      Dataset: Iris Dataset<br>
      Source: UCI Machine Learning Repository / Scikit-learn built-in dataset
    </p>

    <h4>6. Model / Approach</h4>
    <ul>
      <li>Data preprocessing and feature selection</li>
      <li>Training multiple models (Logistic Regression, Decision Tree, Random Forest)</li>
      <li>Selecting the best-performing model based on accuracy</li>
      <li>Built a final prediction system with the selected model</li>
    </ul>

    <h4>7. Results</h4>
    <ul>
      <li>Predicts iris species with high accuracy (around 95-100%)</li>
      <li>Provides fast and reliable predictions</li>
      <li>User-friendly interface for easy interaction</li>
    </ul>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/iris_pred" target="_blank">
      View Repository🗃️🗃️
      </a>
      <br><br>

      Live Demo:
      <a href="https://iris-pred-1.onrender.com/" target="_blank">
      Open Application
      </a>`,
  },
  cityos: {
    title: "CityOS AI (AI-Powered Civic Management Platform)",
    category: "AI • Full Stack • Civic Tech",
    description: `

<h4>1. Description</h4>
<p>
  CityOS AI is an AI-powered civic management platform designed to connect citizens with government departments and improve the way urban problems are reported, assigned, tracked, and resolved. Citizens can report issues such as potholes, damaged roads, broken streetlights, garbage, and other civic problems using images and descriptions, while administrators and government officers can manage and monitor complaints through a centralized dashboard.
</p>

<h4>2. Problem Statement</h4>
<p>
  Citizens often face difficulties reporting everyday civic problems and ensuring that their complaints reach the correct government department. At the same time, authorities need an efficient system to manage large numbers of complaints, assign them to responsible officers, and monitor resolution progress. CityOS AI provides a centralized digital platform to improve communication, transparency, and efficiency in civic issue management.
</p>

<h4>3. Features</h4>
<ul>
  <li>🏙️ Citizen-based civic issue reporting</li>
  <li>📸 Upload images of reported problems</li>
  <li>🤖 AI-powered civic issue analysis and categorization</li>
  <li>🏛️ Department-based complaint management</li>
  <li>👨‍💼 Government officer management</li>
  <li>👥 Citizen management system</li>
  <li>📋 Complaint assignment and tracking</li>
  <li>🔄 Real-time complaint status management</li>
  <li>📊 Analytics and administrative dashboard</li>
  <li>📍 Location-based civic issue management</li>
  <li>🔔 Complaint progress and resolution tracking</li>
  <li>🌐 Modern and responsive web interface</li>
</ul>

<h4>4. Tech Stack</h4>
<ul>
  <li>React.js</li>
  <li>JavaScript</li>
  <li>HTML5</li>
  <li>CSS3</li>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>MongoDB</li>
  <li>REST APIs</li>
  <li>AI / Machine Learning</li>
  <li>Git & GitHub</li>
  <li>Netlify / Vercel</li>
</ul>

<h4>5. System / Architecture</h4>
<p>
  CityOS AI follows a full-stack architecture consisting of a React-based frontend, Node.js and Express.js backend, MongoDB database, and AI-powered services. Citizens interact with the platform through the web interface, while administrators and government officers use dedicated dashboards to manage complaints, citizens, departments, and assignments.
</p>

<h4>6. Model / Approach</h4>
<ul>
  <li>Citizen submits a civic issue with description, image, and relevant details</li>
  <li>AI analyzes and categorizes the reported civic problem</li>
  <li>Complaint is routed to the appropriate department</li>
  <li>Administrator assigns the complaint to a responsible government officer</li>
  <li>Officer reviews the complaint and takes necessary action</li>
  <li>Complaint status is updated throughout the resolution process</li>
  <li>Citizens can track the progress of their complaints</li>
  <li>Administrative analytics provide insights into complaint trends and resolution performance</li>
</ul>

<h4>7. Results</h4>
<ul>
  <li>Provides a centralized platform for managing civic complaints</li>
  <li>Improves communication between citizens and government departments</li>
  <li>Enables faster complaint assignment and tracking</li>
  <li>Provides administrators with citizen, officer, and complaint management</li>
  <li>Displays analytics for monitoring civic issue trends</li>
  <li>Creates a transparent workflow from complaint submission to resolution</li>
  <li>Provides an intuitive and responsive user interface</li>
</ul>

<h4>8. Links</h4>
<p>
  GitHub:
  <a href="https://github.com/Raneesh-69/cityos" target="_blank">
  View Repository 🗃️🗃️
  </a>
  <br><br>

Live Demo: <a href="https://your-cityos-app.netlify.app/" target="_blank">
Open Application </a>

</p>
`,
  },

  "house-price-prediction": {
    title: "House Price Prediction System (Machine Learning Regression App)",
    category: "ML • Regression",
    description: `
    <h4>1. Description</h4>
    <p>
      End-to-end Machine Learning web application that predicts house prices based on property features using multiple regression models. The application includes model comparison, analytics, feature importance visualization, and batch prediction through an interactive Streamlit interface.
    </p>

    <h4>2. Problem Statement</h4>
    <p>
      Estimating house prices manually can be challenging due to the influence of multiple factors such as area, bedrooms, parking, and furnishing status. This project leverages Machine Learning to provide fast and accurate house price predictions.
    </p>

    <h4>3. Features</h4>
    <ul>
      <li>🏠 Real-time house price prediction</li>
      <li>📊 Interactive analytics dashboard</li>
      <li>🤖 Multiple Machine Learning model comparison</li>
      <li>📈 Feature importance visualization</li>
      <li>📉 Exploratory Data Analysis (EDA)</li>
      <li>📂 Batch prediction using CSV upload</li>
      <li>📥 Download prediction results</li>
      <li>🌐 Modern and responsive Streamlit web interface</li>
    </ul>

    <h4>4. Tech Stack</h4>
    <ul>
      <li>Python</li>
      <li>Streamlit</li>
      <li>Pandas</li>
      <li>NumPy</li>
      <li>Scikit-learn</li>
      <li>Matplotlib</li>
      <li>Pickle</li>
      <li>Git & GitHub</li>
      <li>Streamlit Cloud</li>
    </ul>

    <h4>5. Dataset</h4>
    <p>
      Dataset: Housing Price Dataset<br>
      Source: Kaggle Housing Dataset
    </p>

    <h4>6. Model / Approach</h4>
    <ul>
      <li>Data preprocessing and feature engineering</li>
      <li>Feature encoding using One-Hot Encoding</li>
      <li>Training multiple regression models (Linear Regression, Ridge Regression, Random Forest)</li>
      <li>Hyperparameter tuning using RandomizedSearchCV</li>
      <li>Selecting the best-performing model based on evaluation metrics</li>
      <li>Deploying the trained model with Streamlit</li>
    </ul>

    <h4>7. Results</h4>
    <ul>
      <li>Accurately predicts house prices based on user inputs</li>
      <li>Compares multiple Machine Learning models</li>
      <li>Displays model performance metrics and analytics</li>
      <li>Supports CSV-based batch prediction</li>
      <li>Provides an intuitive and responsive user interface</li>
    </ul>

    <h4>8. Links</h4>
    <p>
      GitHub:
      <a href="https://github.com/Raneesh-69/house-price-prediction" target="_blank">
      View Repository 🗃️🗃️
      </a>
      <br><br>

      Live Demo:
      <a href="https://your-house-price-prediction.streamlit.app/" target="_blank">
      Open Application
      </a>
    </p>`,
  },
};
