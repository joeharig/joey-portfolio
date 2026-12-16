import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../icons/Icon';
import './button.scss';


const Button = props => {

    const { type, link } = props;

    switch (type) {
        case 'View Code':
            return (
                <a
                    className="button button--outlined button--with-icon"
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span>View Code</span>
                    <Icon icon="github" />
                </a>
            );
        case 'Case Study':
            return (
                <Link
                    className="button button--filled"
                    to={`/projects${link}`}
                >
                    Case Study
                </Link>
            );
        case 'View':
            return (
                <Link
                    className="button button--filled"
                    to={link}
                >
                    View
                </Link>
            );
        case 'Visit Site':
            return (
                <a
                    className="button button--filled"
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Site
                </a>
            );
        default:
            return null;
    }
};

export default Button;
