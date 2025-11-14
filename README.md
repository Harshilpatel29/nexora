# Nexora

## Description

Nexora is a MERN (MongoDB, Express.js, React, Node.js) Language Exchange Platform designed to connect users with native speakers for interactive language learning. It features real-time chat and video calls powered by Stream API, secure authentication, Zustand for efficient state management, and TanStack Query for optimized data handling, delivering a seamless and responsive user experience.

## Key Features & Benefits

*   **Real-time Communication:** Engage in live conversations via text and video using Stream API integration.
*   **Secure Authentication:** Protect user data with robust authentication protocols.
*   **Efficient State Management:** Utilize Zustand for predictable and scalable application state.
*   **Optimized Data Handling:** Leverage TanStack Query for efficient data fetching, caching, and synchronization.
*   **User Recommendations:** Discover potential language partners through intelligent user recommendations.
*   **Friend Requests:** Easily connect with other learners and build your language exchange network.
*   **OTP based Email Verification:** Secure user signup and reset password process using OTP emails.

## Prerequisites & Dependencies

Before you begin, ensure you have the following installed:

*   **Node.js:** (>=18.x) - JavaScript runtime environment
*   **npm or yarn:** - Package manager
*   **MongoDB:** - NoSQL database
*   **Stream API Account:** - For real-time chat and video call functionality. Get the API Key and Secret from [Stream's Website](https://getstream.io/)

## Installation & Setup Instructions

Follow these steps to set up Nexora on your local machine:

1.  **Clone the Repository:**

    ```bash
    git clone <repository_url>
    cd Nexora
    ```

2.  **Install Backend Dependencies:**

    ```bash
    cd backend
    npm install
    # or
    yarn install
    ```

3.  **Configure Environment Variables:**

    Create a `.env` file in the `backend` directory and add the following:

    ```
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    STREAM_API_KEY=<your_stream_api_key>
    STREAM_API_SECRET=<your_stream_api_secret>
    EMAIL_USERNAME=<your_email_username>
    EMAIL_PASSWORD=<your_email_password>
    PORT=5000
    ```

    Replace the placeholders with your actual MongoDB connection string, JWT secret, Stream API keys, and email credentials.

4.  **Run the Backend Server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    This will start the backend server using nodemon for automatic restarts on code changes.

5.  **Install Frontend Dependencies:**

    ```bash
    cd ../frontend
    npm install
    # or
    yarn install
    ```

6.  **Configure Frontend Environment Variables:**

   Create a `.env` file in the `frontend` directory and add the following:

    ```
    VITE_BASE_URL=http://localhost:5000
    ```
7.  **Run the Frontend Application:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    This will start the React development server.

## Usage Examples & API Documentation

### Backend API Endpoints

| Method | Endpoint                | Description                                   | Request Body                                                                                           |
| :----- | :---------------------- | :-------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| POST   | `/api/auth/signup`      | Registers a new user.                        | `{ fullname, email, password }`                                                                      |
| POST   | `/api/auth/login`       | Logs in an existing user.                     | `{ email, password }`                                                                               |
| GET    | `/api/chat/stream-token`| Retrieves a Stream API token for the user     | N/A (Requires authentication)                                                                          |
| GET    | `/api/user/recommend`   | Gets recommended users for language exchange  | N/A (Requires authentication)                                                                          |
| POST | `/api/user/friend-request/send/:userId`   | Sends Friend Request  | N/A (Requires authentication)                                                                          |

### Code Snippets

**Example: Fetching Recommended Users (Frontend)**

```javascript
import { useQuery } from '@tanstack/react-query';

const fetchRecommendedUsers = async () => {
  const response = await fetch('/api/user/recommend'); // Replace with actual endpoint
  if (!response.ok) {
    throw new Error('Failed to fetch recommended users');
  }
  return response.json();
};

function useRecommendedUsers() {
  return useQuery(['recommendedUsers'], fetchRecommendedUsers);
}
```

## Configuration Options

*   **MongoDB Connection String:** Configure the `MONGO_URI` environment variable to point to your MongoDB instance.
*   **JWT Secret:** The `JWT_SECRET` environment variable should be set to a strong, randomly generated secret key for secure token generation.
*   **Stream API Keys:** Set `STREAM_API_KEY` and `STREAM_API_SECRET` with the credentials from your Stream dashboard.
*   **Email Credentials:** The `EMAIL_USERNAME` and `EMAIL_PASSWORD` environment variables needs to be set in order to properly send verification emails.
*   **Port:** You can adjust the port the backend server runs on by changing the PORT environment variable.

## Contributing Guidelines

Contributions are welcome! If you'd like to contribute to Nexora, please follow these guidelines:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix.
3.  Make your changes and commit them with descriptive messages.
4.  Submit a pull request to the main branch.

## License Information

License is not specified.

## Acknowledgments

*   [Stream](https://getstream.io/) - For providing real-time chat and video infrastructure.
*   [Zustand](https://github.com/pmndrs/zustand) - For simple and effective state management.
*   [TanStack Query](https://tanstack.com/query/v5) - For powerful data fetching and caching.
*   [Mongoose](https://mongoosejs.com/) - Elegant mongodb object modeling for node.js
*   [Nodemon](https://nodemon.io/) - Automatically restart node application when file changes in the directory are detected
