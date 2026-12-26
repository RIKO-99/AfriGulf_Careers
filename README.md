AfriGulf Careers — Connecting African Talent to Opportunities in the Arab Gulf

AfriGulf Careers is an open-source startup job portal built to connect skilled professionals and workers across Africa with employers across the Gulf Cooperation Council (GCC) states: Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, and the United Arab Emirates.
Designed to serve the broader Gulf labor market, the platform supports opportunities across all industries—including Healthcare, Engineering & Construction, Hospitality & Tourism, Logistics, Finance, Retail, Skilled Trades, and Technology.
Open-Source Collaboration: This repository is public! Developers, designers, and contributors are warmly invited to join in building and scaling this platform.

Core Mission & Features

• GCC-Wide Job Board: Browse and filter roles across Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, and the UAE.
• Multi-Industry Coverage: Support for diverse sectors including Healthcare, Civil & Mechanical Engineering, Hospitality, Aviation, Logistics, Corporate Finance, Trades, and IT.
• Relocation & Visa Transparency: Clear tags on job listings for Work Visa Sponsorship, Flight & Accommodation Provided, Relocation Support, and Remote options.
• Role-Based Access (Clerk Auth): Dedicated workflows and dashboards for African Job Seekers (Candidates) and Gulf Employers / Recruitment Agencies.
• Automated User Sync: Real-time synchronization between Clerk authentication and MongoDB via Svix webhooks.
• Application Pipeline Tracking: Candidates can upload CVs/certifications and track application statuses (Pending, Reviewed, Interview, Offer, Rejected).
• Full-Stack Observability (Sentry): End-to-end error tracking and performance monitoring across both the React client and Express API.

Tech Stack


Layer	Technology
Frontend
	React (Vite), Tailwind CSS, React Router, Axios
Backend
	Node.js, Express.js
Database
	MongoDB, Mongoose
Authentication
	Clerk (@clerk/clerk-react, @clerk/express, svix)
Monitoring
	Sentry (@sentry/react, @sentry/node)

Tech StackExport to Sheets

Project Structure

Show Code
Download diagram SVG

Getting Started


Prerequisites

• Node.js (v18 or higher)
• MongoDB (Local instance or MongoDB Atlas URI)
• Clerk Account (Publishable Key, Secret Key, and Webhook Secret)
• Sentry Account (Frontend and Backend DSNs)

1. Clone the Repository

bash
git clone https://github.com/RIKO-99/AfriGulf_Careers.git
cd afrigulf-careers
code .
Use code with caution.

2. Backend Setup

bash
cd server
npm install
Use code with caution.
Create a .env file inside the server/ directory:
env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_WEBHOOK_SECRET=your_svix_webhook_secret
SENTRY_DSN=your_backend_sentry_dsn
CLIENT_URL=http://localhost:5173
Use code with caution.
Start the backend development server:
bash
npm run dev
Use code with caution.

3. Frontend Setup

Open a new terminal window and navigate to the client/ directory:
bash
cd client
npm install
Use code with caution.
Create a .env file inside the client/ directory:
env
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_SENTRY_DSN=your_frontend_sentry_dsn
Use code with caution.
Start the frontend development server:
bash
npm run dev
Use code with caution.

API Endpoints


Method	Endpoint	Access	Description
GET
	/api/jobs	Public	Fetch active GCC jobs (filterable by country, industry, visa & benefits)
GET
	/api/jobs/:id	Public	Get full details for a specific job listing
POST
	/api/jobs	Employer	Post a new job opening in a GCC country
POST
	/api/applications/:jobId	Candidate	Apply to a job with CV and credentials
GET
	/api/applications/user	Candidate	View all applications submitted by the logged-in candidate
GET
	/api/applications/job/:jobId	Employer	Review applicants for a role and update statuses
POST
	/api/webhooks/clerk	Webhook	Sync Clerk user events (user.created, user.updated)

API EndpointsExport to Sheets

Contributing

We welcome developers who want to help connect African talent with opportunities across the Gulf!
1. Fork the repository and create a new branch (git checkout -b feature/your-feature-name).
2. Check open issues or propose a new feature (e.g., GCC currency converter for SAR/AED/QAR/KWD/BHD/OMR, document verification badges, or Arabic/English bilingual UI support).
3. Follow clean code practices and ensure Sentry captures any new API error paths properly.
4. Submit a Pull Request with a clear description of your changes.

License

This project is open-source and available under the MIT License.
