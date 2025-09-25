import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants.js';
import './index.css';

const manifest = new Manifest(config.APP_ID);

function App() {
  const [user, setUser] = useState(null);
  const [carrotVarieties, setCarrotVarieties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    manifest.from('users').me()
      .then(userData => {
        if (userData) {
          setUser(userData);
        }
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      await manifest.login('users', email, password);
      const loggedInUser = await manifest.from('users').me();
      setUser(loggedInUser);
    } catch (err) {
      console.error('Login failed:', err);
      setError('Invalid credentials. Please try again.');
    }
  };

  const logout = async () => {
    await manifest.logout();
    setUser(null);
    setCarrotVarieties([]);
  };

  const loadCarrotVarieties = async () => {
    try {
      const response = await manifest.from('carrot_varieties').find({
        include: ['owner'],
        sort: { createdAt: 'desc' }
      });
      setCarrotVarieties(response.data);
    } catch (err) {
      console.error('Failed to load carrot varieties:', err);
      setError('Could not fetch carrot varieties.');
    }
  };

  const createCarrotVariety = async (varietyData) => {
    try {
      const newVariety = await manifest.from('carrot_varieties').create(varietyData);
      // Refetch to get the owner data included
      await loadCarrotVarieties();
    } catch (err) {
      console.error('Failed to create carrot variety:', err);
      setError('Failed to create new carrot variety. Check your input.');
    }
  };
  
  const deleteCarrotVariety = async (id) => {
    try {
      await manifest.from('carrot_varieties').delete(id);
      setCarrotVarieties(carrotVarieties.filter(v => v.id !== id));
    } catch (err) {
        console.error('Failed to delete carrot variety:', err);
        setError('You may not have permission to delete this variety.');
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl font-medium text-gray-700">Loading CarrotCatalog...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
        {user ? (
            <DashboardPage 
                user={user} 
                carrotVarieties={carrotVarieties} 
                onLogout={logout} 
                onLoadCarrotVarieties={loadCarrotVarieties}
                onCreateCarrotVariety={createCarrotVariety}
                onDeleteCarrotVariety={deleteCarrotVariety}
                error={error}
            />
        ) : (
            <LandingPage onLogin={login} error={error} />
        )}
    </div>
  );
}

export default App;
