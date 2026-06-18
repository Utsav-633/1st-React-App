# React Task Tracker 

A simple, interactive To-Do application built with React and Vite. This project was developed as a hands-on learning exercise to master the foundational concepts of modern React development.

##  Features

* **Add Tasks:** Create new tasks using a simple input form.
* **Complete Tasks:** Toggle the status of a task between "Pending" and "Done" with visual feedback (strikethrough and color changes).
* **Delete Tasks:** Remove unwanted tasks from the list permanently.
* **Dynamic Statistics:** Automatically calculates and displays the total number of tasks and the number of completed tasks.
* **Data Persistence:** Tasks are saved to the browser's `localStorage`, meaning your list stays intact even if you refresh or close the page.

##  Technologies Used

* **React.js:** Core library for building the user interface.
* **Vite:** Next-generation frontend tooling for a lightning-fast development server.
* **React Hooks:**
  * `useState`: For managing the application's data (the task array and the new task input).
  * `useEffect`: For syncing the task data with the browser's local storage.
* **JSX & Inline CSS:** For component structure and styling.

## How to Run Locally

To get a local copy up and running, follow these simple steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone this repository or download the project files.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd my-react-app