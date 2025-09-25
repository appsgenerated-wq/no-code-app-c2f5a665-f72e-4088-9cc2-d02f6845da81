import React, { useEffect, useState } from 'react';
import { ArrowRightOnRectangleIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, carrotVarieties, onLogout, onLoadCarrotVarieties, onCreateCarrotVariety, onDeleteCarrotVariety, error }) => {
  const [newVariety, setNewVariety] = useState({ name: '', description: '', color: 'Orange', daysToMaturity: 70, origin: '' });

  useEffect(() => {
    onLoadCarrotVarieties();
  }, []);

  const handleCreateVariety = async (e) => {
    e.preventDefault();
    await onCreateCarrotVariety({ ...newVariety, daysToMaturity: parseInt(newVariety.daysToMaturity, 10) });
    setNewVariety({ name: '', description: '', color: 'Orange', daysToMaturity: 70, origin: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-orange-500">🥕</span>
              <span className="ml-2 text-xl font-bold text-gray-800">CarrotCatalog</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors"
              >
                <ArrowRightOnRectangleIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Error Display */}
          {error && 
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <span className="block sm:inline">{error}</span>
            </div>
          }

          {/* Create New Variety Form */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add a New Carrot Variety</h2>
            <form onSubmit={handleCreateVariety} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" placeholder="e.g., Danvers 126" value={newVariety.name} onChange={(e) => setNewVariety({...newVariety, name: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm" required />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea id="description" placeholder="A brief description of the variety..." value={newVariety.description} onChange={(e) => setNewVariety({...newVariety, description: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm" rows="3" />
              </div>
              <div>
                <label htmlFor="color" className="block text-sm font-medium text-gray-700">Color</label>
                <select id="color" value={newVariety.color} onChange={(e) => setNewVariety({...newVariety, color: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm">
                    {['Orange', 'Purple', 'Yellow', 'White', 'Red'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="daysToMaturity" className="block text-sm font-medium text-gray-700">Days to Maturity</label>
                <input type="number" id="daysToMaturity" value={newVariety.daysToMaturity} onChange={(e) => setNewVariety({...newVariety, daysToMaturity: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm" />
              </div>
               <div>
                <label htmlFor="origin" className="block text-sm font-medium text-gray-700">Origin</label>
                <input type="text" id="origin" placeholder="e.g., France" value={newVariety.origin} onChange={(e) => setNewVariety({...newVariety, origin: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"/>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="inline-flex items-center justify-center rounded-md border border-transparent bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors">
                  <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                  Add Variety
                </button>
              </div>
            </form>
          </div>

          {/* Varieties List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-800">Carrot Varieties Catalog</h2>
            </div>
            {carrotVarieties.length === 0 ? (
              <p className="text-gray-500 p-6">No carrot varieties yet. Add your first one above!</p>
            ) : (
              <ul role="list" className="divide-y divide-gray-200">
                {carrotVarieties.map(variety => (
                  <li key={variety.id} className="p-6 hover:bg-gray-50 transition-colors flex justify-between items-center">
                    <div className="flex-1">
                        <div className="flex items-center gap-3">
                            <p className="text-lg font-semibold text-orange-600">{variety.name}</p>
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-${variety.color.toLowerCase()}-100 text-${variety.color.toLowerCase()}-800`}>{variety.color}</span>
                        </div>
                        <p className="mt-1 text-sm text-gray-600 max-w-2xl">{variety.description}</p>
                        <div className="mt-2 flex items-center gap-x-4 text-xs text-gray-500">
                            <span>~{variety.daysToMaturity} days to maturity</span>
                            {variety.origin && <><span>&middot;</span><span>Origin: {variety.origin}</span></>}
                            <span>&middot;</span>
                            <span>Added by: {variety.owner?.name || 'Unknown'}</span>
                        </div>
                    </div>
                    {user.id === variety.owner?.id || user.role === 'admin' ? (
                        <button onClick={() => onDeleteCarrotVariety(variety.id)} className="p-2 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors">
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
