import React from 'react';

import ProjectCard from '../uiElements/ProjectCard';
import Header from '../uiElements/Header';

import './projects.scss';
import '../uiElements/section-grid.scss';

// images
import PortfolioCover from'../../photos/portfolio-cover.webp';
import Blu360Cover from'../../photos/blu360-cover.webp';
import WTHCover from'../../photos/what-the-help-cover.webp';
import DesignCover from'../../photos/design-cover.webp';
import TraptrisCover from'../../photos/traptris-cover.webp';
import UCCover from'../../photos/useless-certifications-cover.webp';
import PigCover from'../../photos/pig-cover.webp';

const Projects = props => {
    return (
        <section id="projects">
            <Header 
                title="SELECTED PROJECTS"
                subtitle="2017 - 2020"
            />
            <div className="section-grid body-section">
            <ProjectCard 
                    title="Portfolio"
                    contribution="UI / UX / Dev"
                    image={PortfolioCover}
                    description="View the code and thought process behind designing and structuring my portfolio"
                    tools={[
                        "adobeXD",
                        "react",
                        "sass"
                    ]}
                    buttons={[
                        {
                            type: 'View Code',
                            link: 'https://github.com/joeharig/joey-portfolio'
                        }
                    ]}
                />
                <ProjectCard 
                    title="BLU360"
                    contribution="UI / UX / Dev"
                    image={Blu360Cover}
                    description="A construction app for form / permit submissions and information sharing"
                    tools={[
                        "adobeXD",
                        "react",
                        "sass"
                    ]}
                    buttons={[
                        {
                            type: 'Case Study',
                            link: '/blu360'
                        },
                    ]}
                />
                <ProjectCard 
                    title="What The Help"
                    contribution="UI / UX / Animation"
                    image={WTHCover}
                    description="A chore app for college kids on a budget to get work done around the house"
                    tools={[
                        "adobeXD",
                        "adobeIllustrator",
                        "adobePhotoshop",
                        "adobeAfterEffects"
                    ]}
                    buttons={[
                        {
                            type: 'Case Study',
                            link: '/what_the_help'
                        },
                    ]}
                />
                <ProjectCard 
                    title="Useless Certifications"
                    contribution="Front End Web Dev"
                    image={UCCover}
                    description="A website to certify you in the most ridiculous things"
                    tools={[
                        "adobeIllustrator",
                        "javascript",
                        "googleAnalytics"
                    ]}
                    buttons={[
                        {
                            type: 'View Code',
                            link: 'https://github.com/joeharig/uselesscertifications'
                        }
                    ]}
                />
                <ProjectCard 
                    title="Pig"
                    contribution="Front End Web Dev"
                    image={PigCover}
                    description="A virtual rendition of the dice game 'Pig' with a CPU opponent"
                    tools={[
                        "javascript",
                        "sass"
                    ]}
                    buttons={[]}
                />
                <ProjectCard 
                    title="Traptris"
                    contribution="Development"
                    image={TraptrisCover}
                    description="A version of Tetris coded in python using a Java gui library for the UI"
                    tools={[
                        "python"
                    ]}
                    buttons={[
                        {
                            type: 'View Code',
                            link: 'https://github.com/joeharig/traptris'
                        }
                    ]}
                />
                <ProjectCard 
                    title="Graphic Design"
                    contribution="Graphic Design"
                    image={DesignCover}
                    description="A collection of my designs from school and client work"
                    tools={[
                        "adobeIllustrator",
                        "adobePhotoshop"
                    ]}
                    buttons={[
                        {
                            type: 'View',
                            link: '/design_gallery'
                        },
                    ]}
                />
            </div>
        </section>
    );
};

export default Projects;