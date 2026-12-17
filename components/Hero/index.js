import React from 'react';
import { SiGooglemaps } from 'react-icons/si';
import ContactMe from './ContactMe';
import LanguageSwitch from '../LanguageSwitch';
import { useCopy } from '../../lib/useCopy';

const Hero = () => {
    const t = useCopy();
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Brasília, DF, Brasil')}`;
    return (
        <div className='relative lg:grid lg:grid-cols-2 lg:pt-8 leading-none'>
        <LanguageSwitch />
        <div className='lg:pt-16 pt-12'>
            <h2 className="text-4xl pl-16">{t.greeting}</h2>
            <h2 className="font-bold text-4xl lg:text-5xl pl-16">{t.role}</h2>
            <h3 className="font-bold lg:text-lg pl-16">{t.focus}</h3>
            <p className="pl-16 pt-3 text-sm flex items-center gap-2">
                <span>{t.location}</span>
                <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.mapsLabel}
                    title={t.mapsLabel}
                    className="text-xl leading-none text-[#EA4335]"
                >
                    <SiGooglemaps />
                </a>
            </p>
            <ContactMe />
        </div>
        <div className='px-12'>
            <img src='/images/profile.png' alt='Joir Neto' />
        </div>
    </div>
    )
};

export default Hero;
