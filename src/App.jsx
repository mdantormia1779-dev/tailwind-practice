import { Suspense } from 'react';
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav'
import Navbar from './Components/Navbar/Navbar';
import PricingOption from './Components/PricingOption/PricingOption';
import Chart from './Components/Chart/Chart';

function App() {
const pricingData=fetch("data.json").then(res=>res.json())
  return (
    <>
     <header>
      <Navbar></Navbar>
      {/* <DaisyNav></DaisyNav> */}
     </header>
     <main>
      <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>
        <PricingOption pricingData={pricingData}></PricingOption>
      </Suspense>
      <Chart></Chart>
     </main>
    </>
  )
}

export default App
