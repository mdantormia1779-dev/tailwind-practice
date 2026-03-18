import React, { use } from 'react';
import PricingCard from '../Card/PricingCard';
import DaisyCard from '../DaisyCard/DaisyCard';

const PricingOption = ({pricingData}) => {
    const promiseData=use(pricingData)
    return (
        <div className='m-10'>
            <h2 className='text-3xl md:text-4xl'>Get Our Membership</h2>
            <div className='grid md:grid-cols-3 gap-4 mt-4'>
                {/* {
                    promiseData.map(details=><PricingCard key={details.id} details={details}></PricingCard>)
                } */}
                {
                    promiseData.map(details=><DaisyCard details={details} key={details.id}></DaisyCard>)
                }
            </div>
        </div>
    );
};

export default PricingOption;