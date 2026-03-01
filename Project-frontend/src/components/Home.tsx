import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { fetchGuitars } from '../store/guitarSlice';
import Card from './Card';

// 1. นำเข้าไอคอนที่เราจะใช้ 
import { 
    MagnifyingGlassIcon, 
    XMarkIcon,
    ExclamationTriangleIcon,
    InboxIcon 
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { guitars, status } = useSelector((state: RootState) => state.guitars);

    useEffect(() => {
        if (status === 'idle') dispatch(fetchGuitars());
    }, [status, dispatch]);

    // Filter state 
    const [search, setSearch] = useState('');
    const [brand, setBrand] = useState('all');
    const [priceMin, setPriceMin] = useState('');
    const [priceMax, setPriceMax] = useState('');

    // derive unique brands for filter dropdown 
    const brands = useMemo(() => {
        const s = new Set<string>();
        guitars.forEach(g => { if (g.brand) s.add(g.brand); });
        return Array.from(s).sort();
    }, [guitars]);

    // filtered logic 
    const filtered = useMemo(() => {
        const min = priceMin.trim() === '' ? Number.NEGATIVE_INFINITY : Number(priceMin);
        const max = priceMax.trim() === '' ? Number.POSITIVE_INFINITY : Number(priceMax);
        const q = search.trim().toLowerCase();
        return guitars.filter(g => {
            if (brand !== 'all' && g.brand !== brand) return false;
            if (g.price < min || g.price > max) return false;
            if (q && !g.name.toLowerCase().includes(q) && !g.brand.toLowerCase().includes(q)) return false;
            return true;
        });
    }, [guitars, search, brand, priceMin, priceMax]);

    return (
        // 2. เปลี่ยนพื้นหลังเล็กน้อยให้มีสีเทาอ่อน 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 min-h-screen">
            <div className="text-center mb-12">
                
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 sm:text-5xl md:text-6xl tracking-tight">
                    ตัวเลือกของนักดนตรี
                </h1>
                
                <p className="mt-3 max-w-md mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    เราเป็นมากกว่าร้านค้า เราคือคู่หูเรื่องโทนเสียง ค้นหาแรงบันดาลใจของคุณได้ที่นี่
                </p>
                <div className="mt-8 flex justify-center space-x-4">
                    
                   
                    <Link
                        to="/guitars"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition duration-300 ease-in-out transform hover:-translate-y-0.5"
                    >
                        Browse Guitars
                    </Link>
                    <Link
                        to="/guitars/new"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition duration-300 ease-in-out transform hover:-translate-y-0.5"
                    >
                        Add New Guitar
                    </Link>
                </div>
            </div>

            <section>
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">Featured Guitars</h2>
                    <Link to="/guitars" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors">View all</Link>
                </div>

          
                {status === 'loading' && (
                    <div className="flex justify-center py-12">
                        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    </div>
                )}

                {status === 'succeeded' && (
                    <>
                        
                        <div className="mb-8 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                
                          
                                <div className="relative md:col-span-2">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                                    </div>
                                    <input
                                        type="search"
                                        placeholder="Search name or brand..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 form-input focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                </div>

                                <div className="flex items-center">
                                    <select value={brand} onChange={e => setBrand(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500">
                                        <option value="all">All brands</option>
                                        {brands.map(b => <option key={b} value={b}>{b}</option>)}
                                    </select>
                                </div>

                              
                                <div className="flex items-center space-x-2">
                                    <input type="number" placeholder="Min Price" value={priceMin} onChange={e => setPriceMin(e.target.value)} className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" />
                                    <input type="number" placeholder="Max Price" value={priceMax} onChange={e => setPriceMax(e.target.value)} className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <div className="text-sm text-gray-600">Showing {filtered.length} of {guitars.length} guitars</div>
                                
                            
                                <button 
                                    onClick={() => { setSearch(''); setBrand('all'); setPriceMin(''); setPriceMax(''); }} 
                                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out"
                                >
                                    <XMarkIcon className="h-4 w-4 mr-1.5" />
                                    Clear Filters
                                </button>
                            </div>
                        </div>

                   
                        {filtered.length === 0 ? (
                            <div className="text-center py-16 bg-white rounded-lg shadow">
                                <InboxIcon className="mx-auto h-12 w-12 text-gray-400" />
                                <h3 className="mt-2 text-lg font-medium text-gray-900">No Guitars Found</h3>
                                <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filtered.slice(0, 12).map(g => (
                                    
                                
                                    <Link 
                                        key={g.guitar_id} 
                                        to={`/guitars/${g.guitar_id}`} 
                                        className="group block"
                                    >
                                        <Card 
                                            image={g.image_url} 
                                            title={g.name} 
                                            subtitle={g.brand} 
                                            className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-1"
                                        >
                                            <div className="p-4">
                                                <div className="flex justify-between items-center">
                                                    <div className="text-indigo-600 font-bold text-xl">${g.price.toLocaleString()}</div>
                                                    
                                                    
                                                    <span className="text-sm font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        View &rarr;
                                                    </span>
                                                </div>
                                                
                                                <p className="text-sm text-gray-500 mt-2 line-clamp-2 h-10">{g.description}</p>
                                            </div>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </>
                )}

             
                {status === 'failed' && (
                    <div className="rounded-md bg-red-50 p-4 shadow">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <ExclamationTriangleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-red-800">Unable to load guitars</h3>
                                <p className="mt-1 text-sm text-red-700">Something went wrong while fetching the data. Please try again later.</p>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;