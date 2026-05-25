import { useState } from 'react';
import EnvelopeIntro from './components/EnvelopeIntro';
import Petals from './components/Petals';
import Butterfly from './components/Butterfly';
import Hero from './components/Hero';
import SaveTheDate from './components/SaveTheDate';
import Schedule from './components/Schedule';
import Tagline from './components/Tagline';
import Families from './components/Families';
import Venue from './components/Venue';
import RSVP from './components/RSVP';
import Closing from './components/Closing';
import MusicToggle from './components/MusicToggle';

// Root: envelope → invitation. Page-wide drifting petals + butterfly +
// music toggle live above the main column so they overlay everything.
export default function App() {
  const [opened, setOpened] = useState(false);

  if (!opened) {
    return <EnvelopeIntro onOpen={() => setOpened(true)} />;
  }

  return (
    <>
      <Petals />
      <Butterfly />
      <MusicToggle />
      <main>
        <Hero />
        <SaveTheDate />
        <Schedule />
        <Tagline />
        <Families />
        <Venue />
        <RSVP />
        <Closing />
      </main>
    </>
  );
}
