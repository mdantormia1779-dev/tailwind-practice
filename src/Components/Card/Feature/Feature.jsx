import React from 'react';
import { CircleCheckBig } from 'lucide-react';


const Feature = ({feature}) => {
    console.log(feature);
    return (
        <div className='mt-3 text-sm'>
            <p className='flex gap-2.5'><CircleCheckBig /><span>{feature}</span></p>
        </div>
    );
};

export default Feature;