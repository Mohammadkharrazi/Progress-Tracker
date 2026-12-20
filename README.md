# Daily Progress Tracker

## 🚀 Overview  
A task management app built with React and TypeScript that enables users to create daily tasks, break them into actionable steps, and track progress in real time. The app visualizes task completion with percentage indicators and allows users to review past days' work with a daily recap and overall progress summary.

## 🔧 Tech Stack  
- **Frontend**: React, TypeScript  
- **State Management**: React Context API  
- **Data Handling**: TanStack Query (for fetching, updating, and persisting data)  
- **Data Storage**: JSON files (per day) for local persistence  
- **UI Framework**: Material UI (MUI) for responsive, accessible components  

## 📂 Key Features  
- ✅ Add daily tasks and define step-by-step workflows  
- 📊 Real-time progress visualization (percentage completion) per task and per day  
- 🔍 View historical tasks and progress from previous days  
- 📈 Daily recap view and overall progress summary across all days  

## 💡 Architecture & Implementation  
- **State Management**: Used React Context API to manage task data and progress state across components, eliminating prop drilling and enabling reusable, component-based logic.  
- **Data Flow**: Tasks and steps are stored in structured JSON files (e.g., `tasks_2024-04-05.json`), ensuring persistence without a backend.  
- **Data Operations**: TanStack Query handles all data operations — fetching daily tasks, updating progress, and syncing changes — with typed queries and automatic caching.  
- **UI Design**: Built with Material UI (MUI) for consistent, responsive, and accessible layouts. Components are modular and follow clean React patterns.  

## 🎯 Why This Project?  
This app demonstrates practical implementation of core React concepts:  
- Context API for state management  
- TypeScript for type safety  
- TanStack Query for efficient data handling  
- Local persistence with JSON  
It reflects real-world workflow tracking logic and strengthens understanding of state, data flow, and user experience design in a frontend application.

