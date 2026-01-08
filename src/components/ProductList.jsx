import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../redux/CartSlice';
import { ShoppingCart, Check } from 'lucide-react';

const plantsData = {
  'Air Purifying Plants': [
    {
      id: 1,
      name: 'Snake Plant',
      description: 'Low maintenance plant that purifies air and thrives in low light conditions',
      price: 24.99,
      image: 'https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Spider Plant',
      description: 'Easy to care for plant that removes toxins from the air effectively',
      price: 18.99,
      image: 'https://images.pexels.com/photos/7084308/pexels-photo-7084308.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Peace Lily',
      description: 'Beautiful flowering plant that purifies air and grows well in shade',
      price: 29.99,
      image: 'https://images.pexels.com/photos/7084399/pexels-photo-7084399.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Boston Fern',
      description: 'Natural humidifier that removes formaldehyde from the air',
      price: 26.99,
      image: 'https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Rubber Plant',
      description: 'Hardy plant with glossy leaves that purifies air efficiently',
      price: 32.99,
      image: 'https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      name: 'Aloe Vera',
      description: 'Medicinal plant that filters air and is easy to maintain',
      price: 19.99,
      image: 'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  'Low Maintenance Plants': [
    {
      id: 7,
      name: 'Pothos',
      description: 'Trailing vine that grows in almost any condition with minimal care',
      price: 16.99,
      image: 'https://images.pexels.com/photos/6297358/pexels-photo-6297358.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 8,
      name: 'ZZ Plant',
      description: 'Drought-tolerant plant that thrives on neglect and low light',
      price: 34.99,
      image: 'https://images.pexels.com/photos/2132240/pexels-photo-2132240.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 9,
      name: 'Jade Plant',
      description: 'Succulent with thick leaves that stores water for weeks',
      price: 22.99,
      image: 'https://images.pexels.com/photos/4750356/pexels-photo-4750356.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 10,
      name: 'Cactus Mix',
      description: 'Collection of small cacti requiring minimal watering',
      price: 21.99,
      image: 'https://images.pexels.com/photos/1458435/pexels-photo-1458435.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 11,
      name: 'Dracaena',
      description: 'Tall ornamental plant that tolerates neglect and low light',
      price: 39.99,
      image: 'https://images.pexels.com/photos/7663988/pexels-photo-7663988.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 12,
      name: 'Cast Iron Plant',
      description: 'Nearly indestructible plant perfect for beginners',
      price: 28.99,
      image: 'https://images.pexels.com/photos/6208490/pexels-photo-6208490.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  'Flowering Plants': [
    {
      id: 13,
      name: 'Orchid',
      description: 'Elegant flowering plant with long-lasting blooms',
      price: 44.99,
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 14,
      name: 'African Violet',
      description: 'Compact plant with vibrant purple flowers year-round',
      price: 17.99,
      image: 'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 15,
      name: 'Anthurium',
      description: 'Tropical plant with glossy red heart-shaped flowers',
      price: 36.99,
      image: 'https://images.pexels.com/photos/14737491/pexels-photo-14737491.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 16,
      name: 'Begonia',
      description: 'Colorful flowering plant with beautiful foliage',
      price: 23.99,
      image: 'https://images.pexels.com/photos/5419597/pexels-photo-5419597.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 17,
      name: 'Kalanchoe',
      description: 'Succulent with clusters of bright, long-lasting flowers',
      price: 19.99,
      image: 'https://images.pexels.com/photos/6913508/pexels-photo-6913508.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 18,
      name: 'Christmas Cactus',
      description: 'Festive plant that blooms with vibrant pink flowers',
      price: 25.99,
      image: 'https://images.pexels.com/photos/1446166/pexels-photo-1446166.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  'Tropical Plants': [
    {
      id: 19,
      name: 'Monstera Deliciosa',
      description: 'Iconic plant with large split leaves perfect for modern spaces',
      price: 49.99,
      image: 'https://images.pexels.com/photos/3125195/pexels-photo-3125195.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 20,
      name: 'Bird of Paradise',
      description: 'Dramatic plant with large banana-like leaves',
      price: 54.99,
      image: 'https://images.pexels.com/photos/6208511/pexels-photo-6208511.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 21,
      name: 'Philodendron',
      description: 'Heart-shaped leaves on cascading vines',
      price: 27.99,
      image: 'https://images.pexels.com/photos/5137986/pexels-photo-5137986.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 22,
      name: 'Calathea',
      description: 'Striking patterned leaves that move throughout the day',
      price: 31.99,
      image: 'https://images.pexels.com/photos/8084534/pexels-photo-8084534.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 23,
      name: 'Fiddle Leaf Fig',
      description: 'Popular plant with large violin-shaped leaves',
      price: 59.99,
      image: 'https://images.pexels.com/photos/6208494/pexels-photo-6208494.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 24,
      name: 'Palm Plant',
      description: 'Graceful tropical palm bringing vacation vibes indoors',
      price: 42.99,
      image: 'https://images.pexels.com/photos/3125195/pexels-photo-3125195.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]
};

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const isInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Plant Collection</h1>
          <p className="text-xl text-gray-600">Discover the perfect plants for your space</p>
        </div>

        {Object.entries(plantsData).map(([category, plants]) => (
          <div key={category} className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{category}</h2>
              <div className="w-20 h-1 bg-green-600"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {plants.map((plant) => (
                <div
                  key={plant.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-200">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{plant.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 h-12">{plant.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-green-600">
                        ${plant.price.toFixed(2)}
                      </span>

                      {isInCart(plant.id) ? (
                        <button
                          disabled
                          className="flex items-center space-x-2 bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed"
                        >
                          <Check className="w-5 h-5" />
                          <span>Added</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(plant)}
                          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          <span>Add to Cart</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
