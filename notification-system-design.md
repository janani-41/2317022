# Notification System Design

## Overview
This document outlines the architectural design for a scalable, high-performance notification system capable of handling various event types including placements, event updates, and result announcements. The design focuses on reliability, asynchronous processing, and real-time delivery.

## Stage 1: API Design & Contracts
The system follows RESTful architecture to ensure loose coupling between services.

### Core Endpoints
1. **GET /notifications**
   - **Description:** Fetches a paginated list of notifications for a specific user.
   - **Response (200 OK):**
     ```json
     {
       "status": "success",
       "data": [
         { "id": "uuid-1", "type": "Placement", "message": "Company X is hiring", "read": false }
       ]
     }
     ```
2. **PATCH /notifications/:id**
   - **Description:** Updates the read status of a notification.

## Stage 2: Database Schema
To maintain data integrity, the system utilizes a normalized relational database (PostgreSQL):
- **Users Table:** Stores profile information and notification preferences.
- **Notifications Table:** Stores message content, category (Placement/Event/Result), timestamp, and a foreign key linking to the User ID. 
- **Indexing:** Indexes are applied to `user_id` and `created_at` fields to optimize retrieval speeds during high-traffic periods.

## Stage 3: Event-Driven Architecture
To handle high throughput and avoid blocking the main server threads, the system employs an event-driven flow:
1. **Producer:** When a new update occurs, the backend service publishes an event to the Message Broker.
2. **Message Broker (RabbitMQ/Kafka):** Acts as a buffer, ensuring that even during traffic spikes, no notification requests are lost.
3. **Consumer:** Background workers consume these messages and handle the heavy lifting of user filtering and delivery.



## Stage 4: Scaling Strategy
- **Horizontal Scaling:** The notification microservice is containerized (Docker) and managed via Kubernetes, allowing it to scale up automatically during peak academic event cycles.
- **Caching:** A Redis layer is implemented to cache the most recent notifications for active users, significantly reducing the read load on the primary PostgreSQL database.

## Stage 5: Real-Time Updates
To ensure low-latency delivery, the system replaces traditional polling with persistent connections:
- **WebSockets (Socket.io):** A full-duplex communication channel is established between the client and server. This allows the system to push notifications to the student's dashboard the exact moment they are processed by the consumer.
