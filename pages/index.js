import React from 'react';
import PageHead from '../components/PageHead';
import Hero from '../components/Hero';
import Summary from '../components/Summary';
import Education from '../components/Education';
import Footer from '../components/Footer';
import Repos from '../components/Repos';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import Projects from '../components/Projects';

const Index = ({ user, repos }) => {
    return (
        <div className='container mx-auto bg-betwork'>
            <PageHead/>
            <Hero/>
            <Summary/>
            <Experience/>
            <Education/>
            <Skills/>
            <Certifications/>
            <Projects/>
            <Repos user={user} repos={repos}/>
            <Footer/>
        </div>
    )
}

export async function getServerSideProps(context) {
    const API_URL = process.env.API_URL;
    const request = await fetch(`${API_URL}/api/getUser`);
    const { user, repos } = await request.json();
    return {
        props: {
            user,
            repos,
        }
    }
}

export default Index;