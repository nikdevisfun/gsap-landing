import { useGSAP } from '@gsap/react'
import { navLinks } from '../constants'
import gsap from 'gsap'

function Navbar() {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top',
            },
        })

        navTween.fromTo(
            'nav',
            {
                background: 'transparent',
            },
            {
                background: 'hsla(0, 0%, 0%, .5)',
                backdropFilter: 'blur(10px)',
                duration: 1,
                ease: 'power1.inOut',
            },
        )
    }, [])
    return (
        <nav>
            <div>
                <a href="#" id="home" className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="logo" />
                    <p>Velvet Pour</p>
                </a>
                <ul>
                    {navLinks.map((item) => {
                        return <li key={item.id}>{item.title}</li>
                    })}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
