# Headless WordPress with React Frontend

This project is a headless WordPress setup with a React frontend. It allows you to use WordPress as a backend for managing content while utilizing React for a dynamic user interface.

## Frontend Setup

1. **Install Dependencies**: Navigate to the `frontend` directory and run the following command to install the necessary dependencies:

   ```
   npm install
   ```

2. **Run the Application**: After installing the dependencies, you can start the development server with:

   ```
   npm start
   ```

   This will launch the React application in your default web browser.

3. **Build for Production**: To create a production build of the application, run:

   ```
   npm run build
   ```

   The build artifacts will be generated in the `build` directory.

## Project Structure

- `src/`: Contains the source code for the React application.
  - `App.jsx`: The main component that sets up routing and layout.
  - `components/`: Contains reusable components.
  - `pages/`: Contains page components, including the Home page.

## Additional Notes

- Ensure that your WordPress backend is properly configured and running to fetch data from the REST API.
- You may need to adjust CORS settings on your WordPress installation to allow requests from your React frontend.

## License

This project is licensed under the MIT License.