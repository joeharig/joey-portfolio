import React from 'react';
import Header from '../../components/uiElements/Header';
import HorrorFilmFest from '../../photos/horror-film-fest.webp';
import HighNote from '../../photos/colorad-symphony-highnote-series.webp';
import CS1 from '../../photos/colorado-symph1.webp';
import CS2 from '../../photos/colorado-symph2.webp';
import EX1 from '../../photos/expressive1.webp';
import EX2 from '../../photos/expressive2.webp';
import EX3 from '../../photos/expressive3.webp';
import EX4 from '../../photos/expressive4.webp';
import Lion from '../../photos/lion.webp';
import Bear from '../../photos/bear.webp';
import PolarBear from '../../photos/keeping-it-chill.webp';
import Colorado from '../../photos/colorado.webp';


import CaseStudySection from '../../components/sections/CaseStudySection';

const DesignGallery = () => {
    return (
        <div>
            <Header 
                title="Design Gallery"
                subtitle=""
            />
            <section className="body-section">
                <CaseStudySection 
                    type='imgs'
                    loading="eager"
                    img={[
                        HorrorFilmFest,
                        HighNote, 
                        CS1, 
                        CS2
                    ]}
                    alt={[
                        'Horror Film Festival Poster', 
                        'Symphony Poster', 
                        'Symphony Mailer', 
                        'Symphony Mailer Back'
                    ]}
                />
                <CaseStudySection 
                    type='imgs'
                    img={[
                        EX1,
                        EX2, 
                        EX3, 
                        EX4
                    ]}
                    alt={[
                        'Typographic illustration spelling Calm Like A among scattered letters',
                        'Typographic handgun formed from the words There\'s a Right to Obey and a Right to',
                        'Overlapping black and red letters spelling KOL',
                        'The word ignite centered in a dense ring of tiny letters'
                    ]}
                />
                <CaseStudySection 
                    type='imgs'
                    img={[
                        Colorado,
                        Lion, 
                        PolarBear, 
                        Bear
                    ]}
                    alt={[
                        'Colorado Logo', 
                        'Lion Logo', 
                        'Polar Bear Logo', 
                        'Bear Logo'
                    ]}
                />
            </section>
        </div>
    );
};

export default DesignGallery;