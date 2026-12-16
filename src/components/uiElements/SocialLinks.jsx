import React from 'react';
import SocialLink from './SocialLink';
import './social-links.scss';

const SocialLinks = () => {
    return (
        <div className="social-links">
            <SocialLink
                link="https://www.linkedin.com/in/joey-harig-256a05167/"
                icon="linkedin"
            />
            <SocialLink
                link="https://github.com/joeharig"
                icon="github"
            />
        </div>
    );
};

export default SocialLinks;