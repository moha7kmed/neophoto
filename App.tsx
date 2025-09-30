
import React from 'react';
import Header from './components/Header';
import ImageEditor from './components/ImageEditor';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow p-4 sm:p-6 md:p-8">
        <ImageEditor />
      </main>
    </div>
  );
};

export default App;
