# headless-wordpress-react project

This project is a headless WordPress setup with a React frontend. It allows you to manage content using WordPress while serving it through a modern React application.

## Project Structure

```
headless-wordpress-react
├── backend
│   ├── wp-config.php
│   ├── functions.php
│   └── README.md
├── frontend
│   ├── src
│   │   ├── App.jsx
│   │   ├── components
│   │   │   └── index.jsx
│   │   └── pages
│   │       └── Home.jsx
│   ├── package.json
│   ├── README.md
│   └── .gitignore
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory.
2. Configure the `wp-config.php` file with your database connection details.
3. Add any necessary plugins to enable the WordPress REST API.

## Frontend Setup

1. Navigate to the `frontend` directory.
2. Install dependencies using npm:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```

## Additional Notes

- Ensure that your WordPress installation is accessible to the React application.
- Customize the `functions.php` file to set up any required REST API endpoints for your application.

## License

This project is licensed under the MIT License.