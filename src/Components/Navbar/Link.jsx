import React from 'react';

const Link = ({data}) => {
    return (
        <li className='p-4 hover:bg-red-700'>
            <a href={data.path}>{data.name}</a>
        </li>
    );
};

export default Link;