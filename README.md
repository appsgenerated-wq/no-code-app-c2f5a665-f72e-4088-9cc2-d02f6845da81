# CarrotCatalog

This is a full-stack application for cataloging carrot varieties, built with a Manifest backend and a React frontend.

## Features

- **User Authentication**: Secure user login and registration powered by Manifest.
- **Admin Panel**: A built-in admin interface at `/admin` for managing all data.
- **Carrot Variety CRUD**: Users can create, read, update, and delete their own carrot variety entries.
- **Ownership Policies**: Data is protected by access policies ensuring users can only edit their own content.
- **Modern UI**: A clean, responsive interface built with React and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- A running Manifest backend instance (or use the provided cloud instance).

### Frontend Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Configure Environment**:
    Create a `.env` file in the root of the frontend project and add your Manifest backend URL if you are hosting it yourself:
    ```
    VITE_API_URL=http://localhost:3000/api
    ```
    If you are using the default cloud backend, this step is not necessary.

3.  **Run the application**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Backend Setup (with Manifest)

1.  **Install Manifest CLI**:
    Follow the instructions on the official Manifest documentation to install the CLI.

2.  **Deploy the `manifest.yml`**:
    Take the `manifest.yml` file from this project and deploy it using the Manifest CLI.

    ```bash
    mnfst deploy
    ```

3.  **Access the Admin Panel**:
    Once deployed, navigate to your backend URL + `/admin`. Default credentials are `admin@manifest.build` / `admin`.
