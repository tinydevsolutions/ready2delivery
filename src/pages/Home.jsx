import React from 'react';
import Hero from '../components/main_components/Hero';
import StatsBar from '../components/main_components/StatsBar';
import SeamlessExecution from '../components/main_components/SeamlessExecution';
import WhyChooseUs from '../components/main_components/WhyChooseUs';
import ContactCTA from '../components/main_components/ContactCTA';

const Home = () => {
  return (
    <>
      <div>
        <Hero />
      </div>
      <div>
        <StatsBar />
      </div>
      <div>
        <SeamlessExecution/>
      </div>
      <div>
        <WhyChooseUs/>
      </div>
      <div>
        <ContactCTA/>
      </div>
    </>
  );
};

export default Home;
