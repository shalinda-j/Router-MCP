# MCP Server Architecture Diagram

```mermaid
graph TB
    A[Client Applications] --> B[API Layer]
    B --> C[Workflow Coordinator]
    C --> D[Role Manager]
    C --> E[AI Model Manager]
    D --> F[Role Definitions]
    E --> G[OpenAI Client]
    E --> H[Gemini Client]
    E --> I[GLM Client]
    G --> J[OpenAI API]
    H --> K[Gemini API]
    I --> L[GLM API]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style F fill:#bbdefb
    style G fill:#c8e6c9
    style H fill:#c8e6c9
    style I fill:#c8e6c9
    style J fill:#ffccbc
    style K fill:#ffccbc
    style L fill:#ffccbc
```

## Component Descriptions

### Client Applications
- Web interface (browser-based UI)
- Command-line tools
- Third-party integrations

### API Layer
- RESTful API endpoints
- Request routing and validation
- Response formatting

### Workflow Coordinator
- Orchestrates complex workflows
- Manages iterative processes
- Coordinates cross-role collaboration

### Role Manager
- Assigns tasks to specific roles
- Manages role-specific configurations
- Handles role-based prompting

### AI Model Manager
- Manages connections to different AI models
- Handles authentication and configuration
- Routes requests to appropriate models

### Model Clients
- OpenAI Client: Interface to ChatGPT models
- Gemini Client: Interface to Google Gemini models
- GLM Client: Interface to Zhipu AI models

### AI APIs
- OpenAI API (ChatGPT)
- Google Gemini API
- Zhipu AI GLM API