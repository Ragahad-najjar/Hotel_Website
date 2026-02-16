import React from 'react'
import Hero from '../../Components/Hero/Hero'
import About from '../../Components/About/About'
import Contact from '../../Components/Contact/Contact'
const HomPage = () => {
    return (
    <div className='HomPage'>
        <main>
            <Hero />
            <About />
            <Contact />
        </main>
    </div>
    )
}

export default HomPage