import React, { useEffect } from 'react';
import { Nav, Closing } from './sections/Chrome';
import { Hero } from './sections/Hero';
import { WorkstationSection } from './sections/Workstation';
import { States, Versions, Statement, Layers, Method, Thresholds, Results, Author, Faq } from './sections/Sections';
import { loadKit } from './kit';

// One page, a stack of screens: the hero, the live workstation, the routes, the versions, the
// statement, the layers and method on the surface band, the results, the author, the questions, the close.
export const App: React.FC = () => {
  useEffect(() => { loadKit(); }, []);
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <WorkstationSection />
        <States />
        <Versions />
        <Statement />
        <Layers />
        <Method />
        <Thresholds />
        <Results />
        <Author />
        <Faq />
      </main>
      <Closing />
    </>
  );
};

export default App;
