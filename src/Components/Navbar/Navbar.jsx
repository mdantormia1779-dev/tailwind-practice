import React, { useState } from 'react';
import Link from './Link';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';

const navbarLinks = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Portfolio",
        path: "/portfolio"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const link = navbarLinks.map(data => <Link key={data.id} data={data}></Link>)
    return (
        <div className='flex justify-between m-10'>
            <span className='flex'>
                <Menu className='md:hidden' onClick={() => setOpen(!open)} />
                {
                    open ?
                        <ul className='md:hidden absolute mt-8 bg-green-900'>
                            {link}
                        </ul> :
                        ""
                }
                <h1 className='ml-4 hidden md:block'>my navbar</h1>
            </span>
            <ul className='hidden md:flex'>
                {
                    link
                }
            </ul>
            {/* <ul className='flex'>
                {
                    navbarLinks.map(data=><li className='mr-10'>
                        <a href={data.path}>{data.name}</a>
                    </li>)
                }
            </ul> */}
            <button className='btn-primary'>sign up</button>
        </div>
    );
};

export default Navbar;