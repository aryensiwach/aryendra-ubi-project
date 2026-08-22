# UBI (User Behavior Insights) Integration Assignment

## Project Overview
This project is a full-stack implementation that captures user behavior events (clicks, searches) on a web interface and integrates them with OpenSearch UBI, strictly following the official UBI Event Schema.

## Approach & Architecture
I have implemented a 3-Tier Middleware Architecture:
1. Frontend (React.js): Captures basic user interactions (e.g., searching for a book, clicking on an item, filtering). It sends a raw event payload to the backend.
2. Backend Proxy (Node.js & Express): Acts as a secure middleware. It prevents exposing the OpenSearch database URL to the client-side. It intercepts the payload, attaches a server-side ISO 8601 timestamp, and maps the data to strictly match the OpenSearch UBI schema (using action_name and event_attributes).
3. Database (OpenSearch running via Docker): Receives the formatted event payload and indexes it into the ubi_logs index for visualization in OpenSearch Dashboards.

## How to Run the Project

### Prerequisites
- Node.js installed.
- OpenSearch and OpenSearch Dashboards running locally on port 9200 and 5601.

### 1. Backend Setup
cd backend
npm install
Create a .env file and add: OPENSEARCH_URL="http://127.0.0.1:9200"
npm start 
(Server runs on port 5005)

### 2. Frontend Setup
Open a new terminal:
cd frontend
npm install
npm run dev

## Assumptions Made
1. Anonymous Tracking: For simplicity in this assignment, I assumed anonymous tracking. Session IDs or Client IDs are not strictly enforced in the schema yet, focusing instead on action_name and event_attributes.
2. Database Authentication: I assumed the local OpenSearch instance is running with security plugins disabled for development purposes (http://127.0.0.1:9200 without admin:admin credentials). 
3. Dynamic Mapping: I assumed dynamic mapping is sufficient for the ubi_logs index to capture custom fields inside event_attributes (like bookTitle, clickedPosition).