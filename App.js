import React from 'react';
import Chat from './components/Chat';

export default function App(){
  return (
    <div style={{fontFamily: 'Arial, sans-serif', display:'flex', justifyContent:'center', padding:20}}>
      <div style={{width: 700, border: '1px solid #ddd', borderRadius: 8, padding: 16}}>
        <h2 style={{marginTop:0}}>Persona-Adaptive Support Agent — Demo</h2>
        <Chat />
      </div>
    </div>
  );
}
