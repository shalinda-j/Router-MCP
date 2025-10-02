# Multi-Model Control Plane (MCP) Server

A control plane server that coordinates multiple AI models to automate software development with specialized roles.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-14%2B-blue.svg)](https://nodejs.org/)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Overview

The MCP Server is designed to orchestrate multiple AI models (ChatGPT, GLM, Gemini, etc.) to work together in a software development process. Each AI model is assigned a specific role (Team Lead, Project Manager, Software Engineer, etc.) and they collaborate to complete software projects automatically.

## Features

- **Multi-Model Orchestration**: Coordinate between different AI models
- **Role-Based Architecture**: Each role has specific responsibilities
- **Automated Workflow**: End-to-end software development process
- **Web Interface**: Browser-based UI for easy interaction
- **RESTful API**: Programmatic access to all features
- **Extensible Design**: Easy to add new roles or models
- **Simulated Mode**: Works without API keys for demonstration

## Roles

1. **Team Lead** - Overall project direction and team coordination
2. **Project Manager** - Manages project timeline, resources, and deliverables
3. **Software Engineer** - Implements code solutions and technical architecture
4. **QA Engineer** - Ensures quality through testing and validation
5. **Architect** - Designs system architecture and technical decisions
6. **UI/UX Designer** - Creates user interfaces and experience designs
7. **Cybersecurity Analyst** - Ensures security best practices
8. **SEO Manager** - Optimizes content for search engines

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

```bash
cd mcp-server
npm install
```

## Configuration

Create a `.env` file in the root directory with your API keys:

```env
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
GLM_API_KEY=your_glm_api_key_here
PORT=3000
```

The server will work without API keys in simulated mode for demonstration purposes.

## Usage

Start the server:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

Access the web interface at `http://localhost:3000`

## Web Interface

The MCP server includes a browser-based interface with three main tabs:

1. **Workflow**: Execute complete software development workflows
2. **Coordinate**: Facilitate collaboration between two specific roles
3. **Roles**: View all available roles and their descriptions

## API Endpoints

- `GET /` - Server status and web interface
- `POST /api/workflow` - Execute a complete workflow
- `POST /api/workflow/iterative` - Execute an iterative workflow
- `POST /api/coordinate` - Coordinate between two roles
- `GET /api/roles` - List all roles
- `POST /api/roles/:roleKey/task` - Assign a task to a specific role

## Example Workflow Request

```json
POST /api/workflow
{
  "projectDescription": "Build a todo list application with React and Node.js"
}
```

## Architecture

See `docs/architecture.md` for detailed architecture information.

## Documentation

- `docs/user-guide.md` - Complete user guide
- `docs/architecture.md` - System architecture details
- `docs/api-setup.md` - API key configuration guide
- `docs/architecture-diagram.md` - Visual architecture diagram

## Contributing

We welcome contributions from the community! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to submit pull requests, report issues, and contribute to the project.

Please also follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all interactions with the project.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Future Enhancements

- Real-time communication between roles
- Conflict resolution mechanisms
- Advanced project tracking and monitoring
- Integration with development tools (Git, CI/CD, etc.)
- Custom role creation and configuration