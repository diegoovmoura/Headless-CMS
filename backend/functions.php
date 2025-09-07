<?php
// This file is used to define custom functions, hooks, and filters for the WordPress theme or plugin.
// It can be used to set up REST API endpoints for the React frontend.

// Example of adding a custom REST API endpoint
add_action('rest_api_init', function () {
    register_rest_route('custom/v1', '/data', array(
        'methods' => 'GET',
        'callback' => 'get_custom_data',
    ));
});

function get_custom_data() {
    // Fetch or prepare the data you want to return
    $data = array(
        'message' => 'Hello from WordPress!',
        'status' => 'success',
    );

    return new WP_REST_Response($data, 200);
}
?>