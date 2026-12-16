import React from 'react';
import { Link } from 'react-router-dom';
import './not-found.scss';

const NotFound = () => {
    return (
        <section className="not-found">
            <h1>Page not found</h1>
            <p>That page doesn’t exist.</p>
            <Link to="/">Back home</Link>
        </section>
    );
};

export default NotFound;
