import React, { useState } from 'react';
import { EyeIcon, FireIcon, GlobeAltIcon, SunIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin, error }) => {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  const features = [
    {
      name: 'Explore Varieties',
      description: 'Discover a world of carrots, from classic orange to vibrant purple, each with unique flavors and histories.',
      icon: GlobeAltIcon,
    },
    {
      name: 'Track Your Garden',
      description: 'Log the carrot varieties you plant and monitor their growth, from seed to harvest.',
      icon: SunIcon,
    },
    {
      name: 'Share with the Community',
      description: 'Contribute your own findings and favorite carrot varieties to our ever-growing catalog.',
      icon: FireIcon,
    },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center">
              <span className="text-2xl font-bold text-orange-500">🥕</span>
              <span className="ml-2 text-xl font-bold tracking-tight text-gray-900">CarrotCatalog</span>
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero section */}
        <div className="relative isolate pt-14">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#fb923c] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
          </div>
          <div className="py-24 sm:py-32 lg:pb-40">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">The Ultimate Carrot Companion</h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">Discover, catalog, and share the world's diverse carrot varieties. From your garden to our global database.</p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <form onSubmit={handleDemoLogin} className="flex flex-col sm:flex-row items-center gap-4">
                    <button type="submit" className="rounded-md bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-all duration-200">Login as Demo User</button>
                    <a href="/admin" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold leading-6 text-gray-900">Admin Panel <span aria-hidden="true">→</span></a>
                  </form>
                </div>
                {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
            <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#fb923c] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
          </div>
        </div>

        {/* Feature section */}
        <div className="mx-auto mt-12 max-w-7xl px-6 sm:mt-20 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything You Need to Know About Carrots</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">Our platform provides the tools to manage and explore carrot varieties like never before.</p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <feature.icon className="h-5 w-5 flex-none text-orange-500" aria-hidden="true" />
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white mt-32">
          <div className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
            <p className="text-center text-xs leading-5 text-gray-500">&copy; {new Date().getFullYear()} CarrotCatalog, Inc. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;
