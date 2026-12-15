
import { Suspense } from 'react';
import './App.css';

import Countries from './components/Countries/Countries';
import Loading from './components/Loading/Loading';

// Fetch countries data
const countriesPromise = fetch(
    'https://openapi.programming-hero.com/api/all'
).then((response) => {
    if (!response.ok) {
        throw new Error('Failed to fetch countries');
    }

    return response.json();
});

function App() {
    return (
        <main className="app">
            <Suspense fallback={<Loading />}>
                <Countries countriesPromise={countriesPromise} />
            </Suspense>
        </main>
    );
}

export default App;
