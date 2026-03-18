import React from 'react';
import Feature from './Feature/Feature';

const PricingCard = ({ details }) => {
    const feature=details.features;
    return (
        <div className='p-10 bg-blue-900 border rounded-md flex flex-col'>
            <div>
                <h1 className='lg:text-5xl'>{details.name}</h1>
                <h2 className='lg:text-3xl'>{details.price}</h2>
            </div>
            {/* card body  */}
            <div className='bg-green-950 rounded-md p-4 mt-2 flex-1'>
                <p className='font-bold'>{details.description}</p>
                {feature.map((feature,index)=><Feature key={index} feature={feature}></Feature>)}
            </div>
            <button className="btn w-full mt-2">Subscribe</button>
        </div>
    );
};

export default PricingCard;