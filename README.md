# BriefReady – AI-Assisted Project Requirement Clarification

**From unclear requests to clear project briefs.**

🌐 **Live Demo:** [Visit BriefReady](https://brief-ready-eta-three.vercel.app/)

BriefReady is an AI-assisted platform for identifying incomplete requirements, clarifying project
expectations and generating structured project briefs.

It helps freelancers, small development teams, consultants and student project teams identify incomplete requirements, clarify project expectations and establish a better understanding of what needs to be built before development begins.

## Problem Statement

Project requests often arrive through informal messages, emails or conversations. Although they may describe the general idea, they frequently leave important details unanswered.

For example:

> "Build a modern website quickly with all the necessary features."

This request does not clearly specify:

- What pages are required?
- Which features should be implemented?
- Who will provide the content?
- What is the expected deadline?
- How will project completion be evaluated?

Such incomplete requirements can lead to incorrect assumptions, scope changes, development delays and client dissatisfaction.

## Proposed Solution

BriefReady analyzes the original project request and organizes the extracted information into three categories:

1. **Confirmed Requirements:** Details explicitly mentioned in the client's request.
2. **Unclear Requirements:** Vague statements or requirements that need further explanation.
3. **Missing Decisions:** Important project details that have not been addressed.

Based on the analysis, the platform generates relevant clarification questions and creates a structured project brief.

An important design principle is evidence traceability: extracted requirements should be linked to the original client wording, and unsupported assumptions should never be presented as confirmed requirements.

## Key Features

- **AI-Powered Requirement Analysis:** Analyzes unstructured project requests.
- **Requirement Classification:** Separates confirmed, unclear and missing information.
- **Evidence Traceability:** Connects extracted requirements to their original wording.
- **Clarification Questions:** Generates relevant questions based on identified gaps.
- **Structured Project Brief:** Generates an organized project summary and deliverables.
- **Responsibilities:** Helps document client and development team responsibilities.
- **Definition of Done:** Establishes criteria for evaluating project completion.
- **Copy Functionality:** Makes it easy to copy the final project brief.
- **Reset Functionality:** Allows users to start a new analysis.

## How It Works

BriefReady follows a five-step workflow:

1. **Paste Project Request:** Enter the original client message.
2. **Analyze Requirements:** Identify confirmed, unclear and missing information.
3. **Generate Clarification Questions:** Create questions to resolve ambiguous and missing details.
4. **Generate Project Brief:** Produce a structured summary, deliverables, responsibilities and definition of done.
5. **Copy:** Review and copy the final project brief.

## Technology Stack

| Component           | Technology      |
| ------------------- | --------------- |
| Frontend            | React.js        |
| Backend             | Python, FastAPI |
| AI Processing       | LLM API         |
| Data Validation     | Pydantic        |
| Styling             | Tailwind CSS    |
| Frontend Deployment | Vercel          |
| Backend Deployment  | Render          |

## System Architecture

The application follows a frontend-backend architecture.

**1. React Frontend**

- Accepts the original project request.
- Displays requirement analysis and clarification questions.
- Provides editable project brief sections.

**2. FastAPI Backend**

- Receives requests from the frontend.
- Coordinates AI processing.
- Handles API communication and response processing.

**3. AI Processing Layer**

- Extracts project requirements.
- Classifies requirements.
- Identifies missing information.
- Generates clarification questions and project briefs.

**4. Validation Layer**

- Validates AI-generated responses using Pydantic.
- Checks the expected response structure.
- Supports evidence verification before displaying results.

**5. Structured Response**

- Returns validated information to the frontend as JSON.

## Project Structure

The following is the recommended repository structure. Update it to match the actual files in your project.

```text
BriefReady/
│
├── .vscode/
│   └── settings.json
│
├── backend/
│   ├── .env
│   ├── .gitignore
│   ├── ai_services.py
│   ├── main.py
│   ├── prompts.py
│   ├── requirements.txt
│   ├── schemas.py
│   └── validators.py
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── Analysis.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── styles/
│   │   │   ├── Analysis.css
│   │   │   └── Home.css
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .gitignore
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

Follow these instructions to run BriefReady locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git
- An API key from the LLM provider configured by the backend

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd BriefReady
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```
Set up the environment variable.
Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend should be available at:

```text
http://127.0.0.1:8000
```

### 3. Set Up the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Set up the environment variable.

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal (commonly `http://localhost:5173`).
### 4. Set up the Environment Variables

BriefReady uses separate environment configuration files for the frontend and backend.

#### 1. Backend Environment Variables

Create a `.env` file inside the `backend/` directory and configure the following variables:

```env
LLM_MODEL=your_llm_model
LLM_URL=your_llm_api_url
LLM_KEY=your_llm_api_key
```
#### Environment Variable Descriptions

| Variable | Description |
|----------|-------------|
| `LLM_MODEL` | Specifies the LLM model used for AI-powered requirement analysis and project brief generation. |
| `LLM_API_URL` | API endpoint URL used to communicate with the LLM provider. |
| `LLM_API_KEY` | Authentication key used to access the LLM API. |

#### 2. Frontend Environment Variables

Create a `.env` file inside the `frontend/` directory and configure the following variable:

```env
VITE_API_BASE_URL=your_backend_api
```
### 5. Run the Application

Keep both backend and frontend servers running.

Open the frontend in your browser and:

1. Enter a project request.
2. Generate the requirement analysis.
3. Review confirmed, unclear and missing requirements.
4. Generate clarification questions.
5. Create and edit the project brief.
6. Copy the final output.

## Responsible AI and Data Privacy

BriefReady is designed around responsible AI practices.

- **Evidence Traceability:** Extracted requirements should reference the original client request.
- **No Fabricated Requirements:** Unsupported information should not be classified as confirmed.
- **Human Oversight:** Users can review and edit generated results.
- **Privacy:** Client requests should not be retained by default.
- **Secure API Handling:** API credentials remain on the backend.
- **Output Validation:** AI responses are validated before being presented to users.

AI assists with requirement clarification, while humans retain control over project decisions.

## Impact

BriefReady aims to:

- Reduce the manual effort required to review project requests.
- Identify incomplete requirements before development.
- Improve communication between clients and developers.
- Create more consistent project documentation.
- Reduce avoidable misunderstandings about project scope.

## Future Improvements

Potential areas for further development include:

- Exporting project briefs as PDF and DOCX.
- Saving and managing previous project briefs.
- Supporting multiple project request formats.
- Improving requirement classification and evidence verification.
- Adding collaboration features for clients and development teams.

## Author

 Shraddha Gupta

## Conclusion

**BriefReady – Clarity Before Development.**

Every project starts with a conversation. BriefReady helps turn that conversation into a clear understanding of what needs to be built.

