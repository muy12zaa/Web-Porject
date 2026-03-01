import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch } from '../store';
import { addGuitar, updateGuitar } from '../store/guitarSlice';
import { XMarkIcon } from '@heroicons/react/24/outline';

type Guitar = {
    guitar_id?: number;
    name: string;
    brand: string;
    price: number;
    description: string;
    stock_quantity: number;
    image_url: string;
};

interface Props {
  guitar?: Guitar;
  onClose?: () => void; 
}

const GuitarForm = ({ guitar, onClose }: Props) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate(); 
    const [formData, setFormData] = useState<Guitar>({
        name: '',
        brand: '',
        price: 0,
        description: '',
        stock_quantity: 0,
        image_url: ''
    });

    useEffect(() => {
        if (guitar) setFormData(guitar);
    }, [guitar]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'stock_quantity' ? Number(value) || 0 : value
        } as unknown as Guitar)); 
    };

   
    const handleClose = () => {
        if (onClose) {
            onClose(); 
        } else {
            navigate('/guitars'); 
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (formData.guitar_id) {
        dispatch(updateGuitar(formData as any));
      } else {
        dispatch(addGuitar(formData as any));
      }
      handleClose(); 
    };
    
    return (
        
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 modal-overlay">
         
            <div className="bg-white rounded-lg p-6 max-w-lg w-full shadow-2xl modal-content relative">
                
             
                {onClose && (
                    <button 
                        type="button"
                        onClick={handleClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <span className="sr-only">Close</span>
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                )}

                <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-4">
                    {guitar ? 'Edit Guitar' : 'Add New Guitar'}
                </h2>
                               
                                {formData.image_url && (
                                    <div className="mb-4">
                                        <div className="w-full h-48 overflow-hidden rounded-md bg-gray-100">
                                            <img src={formData.image_url} alt="preview" className="w-full h-full object-cover block" onError={(e) => {(e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x600?text=No+Image';}} />
                                        </div>
                                    </div>
                                )}
                
             
                <form onSubmit={handleSubmit} className="space-y-4">
                    
             
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                        <input
                            type="text"
                            id="brand"
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>

                 
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                required
                                min="0"
                                step="0.01"
                            />
                        </div>
                        <div>
                            <label htmlFor="stock_quantity" className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                            <input
                                type="number"
                                id="stock_quantity"
                                name="stock_quantity"
                                value={formData.stock_quantity}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                required
                                min="0"
                            />
                        </div>
                    </div>


                    <div>
                        <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                        <input
                            type="url"
                            id="image_url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="https://..."
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            rows={4}
                        />
                    </div>

                 
                    <div className="flex justify-end space-x-4 pt-4 mt-6 border-t">
                        <button 
                            type="button" 
                            onClick={handleClose} 
                            className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                        >
                           
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            {guitar ? 'Update' : 'Add'} Guitar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GuitarForm;