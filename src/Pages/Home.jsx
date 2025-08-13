import React from 'react';
import HeroSection from '../Components/HeroSection';
import ChairsSection from '../Components/ChairsSection';
import LatestSection from '../Components/LatestSection';
import Shopex from '../Components/Shopex';
function Home() {
  return (
    <>
      <HeroSection />
      <div id="FIXER">
        <ChairsSection />
        <LatestSection />
        <Shopex />
      </div>
    </>
  )
}

export default Home