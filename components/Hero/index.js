import React from 'react';
import ContactMe from './ContactMe';
import LanguageSwitch from '../LanguageSwitch';
import { useCopy } from '../../lib/useCopy';

const Hero = () => {
    const t = useCopy();
    return (
        <div className='relative mx-auto max-w-5xl px-6 pt-8 md:px-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-16'>
            <LanguageSwitch />
            <div className='pt-14 lg:pt-8'>
                <p className='font-mono text-xs uppercase tracking-[0.22em] text-orange'>
                    {t.focus}
                </p>
                <h2 className='font-display mt-4 text-4xl leading-none text-paper md:text-6xl'>
                    {t.greeting}
                </h2>
                <h2 className='font-display mt-3 text-3xl leading-none text-paper/80 md:text-5xl'>
                    {t.role}
                </h2>
                <ContactMe />
            </div>
            <div className='mt-10 flex justify-center lg:mt-0 lg:justify-end'>
                <img
                    src='/images/profile.png'
                    alt='Joir Neto'
                    className='w-64 rounded-2xl border border-line object-cover shadow-[0_0_80px_rgba(240,94,123,0.18)] md:w-80'
                />
            </div>
        </div>
    )
};

export default Hero;
