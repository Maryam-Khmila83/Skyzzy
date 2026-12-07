# ☁️ Meet Skyzzy
### The sky has issues, and apparently, so does its personality.

Skyzzy is an AI-powered weather application that transforms real-time weather information into an interactive character experience.

Instead of simply displaying temperature and weather conditions, Skyzzy gives the weather a personality. Depending on the weather, users meet a different Skyzzy character, complete with an AI-generated mood, personality, and humorous quote.

The project explores the integration of local Large Language Models (LLMs), workflow automation, weather APIs, and web technologies in a lightweight interactive application.

---

## Features

- **Real-time Weather Information:** Retrieve weather conditions and location data using the Open-Meteo API.
- **AI-Generated Personalities:** Generate character personalities, moods, and humorous quotes using a locally running LLM.
- **Weather-Based Characters:** Display different mascot characters according to weather conditions.
- **Automated AI Workflow:** Orchestrate the weather-to-personality generation process using n8n.
- **Progressive Web App (PWA):** Installable application with a standalone app experience.
- **Local AI Processing:** Run the language model locally through Ollama without relying on a paid LLM API.

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Workflow Automation | n8n |
| Weather Data | Open-Meteo API |
| Local LLM Runtime | Ollama |
| Language Model | Qwen2.5:3B |
| Backend / Webhook Proxy | Python |
| Application Format | Progressive Web App (PWA) |

## Architecture

Skyzzy follows a workflow-driven architecture connecting the frontend, weather service, automation workflow, and local language model.

1. The user enters a city through the frontend.
2. Weather information is retrieved using Open-Meteo.
3. The frontend sends a request to the local Python webhook proxy.
4. The proxy forwards the request to the n8n workflow.
5. n8n orchestrates the AI generation process using Ollama and Qwen2.5:3B.
6. The generated personality and weather-related response are returned to the frontend.
7. Skyzzy displays the weather information and the corresponding character.

## 🖥️ Application Preview

![Weather-Mood](screenshots/dashboard1.jpg)
![Weather-Mood](screenshots/dashboard2.jpg)

## 🎥 LinkedIn Demo Video

(https://lnkd.in/p/e-p-Rn3J)

## 📁 Project Structure

```text
Skyzzy/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── icons/
│   │   └── mascot/
│   ├── manifest.json
│   └── sw.js
│
├── webhook_proxy.py
│
├── n8n/
│   └── skyzzy-workflow.json
│
├── README.md
└── .gitignore
```

*The n8n workflow export will be included in the repository.*

---

## What I Explored

Building Skyzzy provided an opportunity to explore:

- Integrating local LLMs into an interactive application.
- Designing automation workflows with n8n.
- Connecting frontend applications to webhook-based backend workflows.
- Working with external weather APIs.
- Configuring local services and cross-origin communication (CORS).
- Building an installable Progressive Web App.

## Future Improvements

- Improve character behavior and personality variations.
- Expand weather-based interactions.
- Enhance the PWA experience.
- Improve error handling and workflow reliability.


---

*Skyzzy: Because even the weather deserves an attitude.* ☁️