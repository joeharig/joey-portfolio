import React from 'react';
import Icon from '../icons/Icon';

const LABELS = {
    linkedin: 'LinkedIn',
    github: 'GitHub',
};

const SocialLink = props => {
    const label = LABELS[props.icon] || props.icon;

    return (
        <a 
            target="_blank"
            href={props.link}
            rel="noopener noreferrer"
            aria-label={label}
        >
            <Icon icon={props.icon} />
        </a>
    );
};

export default SocialLink;
