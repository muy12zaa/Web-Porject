import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { fetchGuitars, deleteGuitar } from '../store/guitarSlice';
import GuitarForm from './GuitarForm';

const GuitarList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { guitars, status, error } = useSelector((state: RootState) => state.guitars);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGuitars());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="text-center p-8 bg-red-100 rounded-lg m-4">
        <div className="text-red-500 text-xl font-semibold">Error</div>
        <div className="text-red-600 mt-2">{error}</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center p-6 bg-white shadow-sm mb-6 rounded-lg">
        <h1 className="text-3xl font-bold text-gray-800">Guitar Collection</h1>
        <button
          onClick={() => { setSelected(null); setIsFormOpen(true); }}
          className="btn bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600 transition-all duration-200 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New Guitar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {guitars.map((guitar) => (
          <div 
            key={guitar.guitar_id} 
            className="guitar-card bg-white rounded-lg shadow-lg overflow-hidden 
                       transition-all duration-300 ease-in-out 
                       hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="relative overflow-hidden h-56 sm:h-64 bg-gray-100 flex items-center justify-center">
              <img
                src={guitar.image_url || 'https://via.placeholder.com/800x600?text=No+Image'}
                alt={guitar.name}
                className="block w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x600?text=No+Image';
                }}
              />
              <div className="absolute top-2 right-2">
                <span className="bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-700">
                  Stock: {guitar.stock_quantity}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{guitar.name}</h2>
              <p className="text-gray-600 text-lg font-medium">{guitar.brand}</p>
              <p className="text-2xl font-bold text-indigo-600 mt-3">
                ${guitar.price.toLocaleString()}
              </p>
              <p className="text-gray-600 mt-3 line-clamp-2 min-h-[3rem]">{guitar.description}</p>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this guitar?')) {
                      dispatch(deleteGuitar(guitar.guitar_id));
                    }
                  }}
                  className="btn px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 flex items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
                <button
                  onClick={() => { setSelected(guitar); setIsFormOpen(true); }}
                  className="btn px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200 flex items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isFormOpen && (
        <GuitarForm guitar={selected ?? undefined} onClose={() => { setIsFormOpen(false); setSelected(null); }} />
      )}
    </div>
  );
};

export default GuitarList;