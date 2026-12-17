import React from 'react';
import ContactMe from './ContactMe';
import LanguageSwitch from '../LanguageSwitch';
import { useCopy } from '../../lib/useCopy';

const Hero = () => {
    const t = useCopy();
    return (
        <div className='relative lg:grid lg:grid-cols-2 lg:pt-8 leading-none'>
        <LanguageSwitch />
        <div className='lg:pt-16 pt-12'>
            <h2 className="text-4xl pl-16">{t.greeting}</h2>
            <h2 className="font-bold text-4xl lg:text-5xl pl-16">{t.role}</h2>
            <h3 className="font-bold lg:text-lg pl-16">{t.focus}</h3>
            <p className="pl-16 pt-3 text-sm">{t.location}</p>
            <ContactMe />
        </div>
        <div className='px-12'>
            <img src='/images/profile.png' alt='Joir Neto' />
        </div>
    </div>
    )
};

export default Hero;
