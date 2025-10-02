# MCP Server User Guide

## Introduction

The Multi-Model Control Plane (MCP) Server is an innovative system that coordinates multiple AI models to automate software development processes. By assigning specific roles to different AI models, the MCP server enables collaborative automated software development.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download the MCP server repository
2. Navigate to the project directory:
   ```
   cd mcp-server
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Running the Server

Start the MCP server:
```
npm start
```

The server will start on `http://localhost:3000` by default.

## Using the Web Interface

Once the server is running, you can access the web interface at `http://localhost:3000`.

### Workflow Tab

1. Enter a project description in the text area
2. Optionally select "Iterative Workflow" for multiple refinement cycles
3. Click "Execute Workflow" to start the automated development process

### Coordinate Tab

1. Select two roles from the dropdown menus
2. Enter tasks for each role
3. Click "Coordinate Roles" to initiate collaboration between the selected roles

### Roles Tab

View all available roles and their descriptions.

## Using the API

The MCP server provides a RESTful API for programmatic access.

### Execute a Workflow

```
POST /api/workflow
Content-Type: application/json

{
  "projectDescription": "Build a todo list application with React"
}
```

### Execute an Iterative Workflow

```
POST /api/workflow/iterative
Content-Type: application/json

{
  "projectDescription": "Build a todo list application with React",
  "iterations": 3
}
```

### Coordinate Between Roles

```
POST /api/coordinate
Content-Type: application/json

{
  "role1": "softwareEngineer",
  "task1": "Create a React component for a todo list",
  "role2": "uiUxDesigner",
  "task2": "Design a user interface for a todo list application"
}
```

### Get Available Roles

```
GET /api/roles
```

### Assign Task to Specific Role

```
POST /api/roles/:roleKey/task
Content-Type: application/json

{
  "task": "Task description",
  "context": {
    "additional": "context data"
  }
}
```

## Role Descriptions

The MCP server includes the following predefined roles:

1. **Team Lead** - Provides overall project direction and team coordination
2. **Project Manager** - Manages project timeline, resources, and deliverables
3. **Software Engineer** - Implements code solutions and technical architecture
4. **QA Engineer** - Ensures quality through testing and validation
5. **Architect** - Designs system architecture and technical decisions
6. **UI/UX Designer** - Creates user interfaces and experience designs
7. **Cybersecurity Analyst** - Ensures security best practices and vulnerability assessment
8. **SEO Manager** - Optimizes content and structure for search engines

## Model Assignments

Each role is assigned to a specific AI model optimized for that role:

- **OpenAI (GPT-4)**: Team Lead, Software Engineer, UI/UX Designer
- **Google Gemini**: Project Manager, Architect, SEO Manager
- **Zhipu AI (GLM)**: QA Engineer, Cybersecurity Analyst

## Configuration

To use real AI models, you need to configure API keys in a `.env` file:

```
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
GLM_API_KEY=your_glm_api_key
```

See `docs/api-setup.md` for detailed instructions on obtaining API keys.

## Development

### Project Structure

```
mcp-server/
├── src/
│   ├── api/              # AI model clients
│   ├── models/           # AI model manager
│   ├── team/             # Role manager
│   ├── coordinator/      # Workflow coordinator
│   └── index.js          # Main server
├── configs/
│   └── mcp.config.js     # Configuration
├── public/
│   └── index.html        # Web interface
├── scripts/
│   └── test-scripts.js   # Test scripts
├── docs/
│   ├── architecture.md   # System architecture
│   ├── api-setup.md      # API key setup
│   └── user-guide.md     # This document
├── .env.example          # Example environment file
├── package.json          # Dependencies and scripts
└── README.md             # Project overview
```

### Extending the System

1. **Adding New Roles**: Modify `configs/mcp.config.js` to add new roles
2. **Adding New Models**: Create a new client in `src/api/` and update `AIModelManager`
3. **Custom Workflows**: Extend `WorkflowCoordinator` with new orchestration patterns

## Troubleshooting

### Common Issues

1. **Server fails to start**: Check that port 3000 is not in use
2. **API returns errors**: Verify API keys are correctly configured
3. **Slow responses**: Some AI models may take time to process complex requests

### Getting Help

- Check the console output for error messages
- Review the documentation in the `docs/` directory
- Ensure all dependencies are properly installed

## Future Enhancements

Planned improvements for the MCP server:

1. Real-time communication between roles
2. Advanced conflict resolution mechanisms
3. Integration with development tools (Git, CI/CD pipelines)
4. Performance monitoring and analytics
5. Custom role creation through the API
6. Plugin architecture for third-party integrations