import React, { useEffect, useState } from 'react';

const Home = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            const response = await fetch('http://localhost/wp-json/wp/v2/posts');
            const data = await response.json();
            setPosts(data);
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h1>Home Page</h1>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h2>{post.title.rendered}</h2>
                        <div dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;