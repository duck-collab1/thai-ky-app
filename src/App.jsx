import React, { useState } from 'react';
import Login from './Login';
import PregnancyTimeline from './PregnancyTimeline';
import { STYLE } from './constants';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      <style>{STYLE}</style>
      {user ? (
        <PregnancyTimeline user={user} onSwitchUser={() => setUser(null)} />
      ) : (
        <Login onIdentified={setUser} />
      )}
    </>
  );
}
