import React, { useState } from 'react'
import { Star, Clock, MapPin, Phone, Mail, ShoppingCart, Plus, Heart } from 'lucide-react'

const PizzaDeliveryWebsite = () => {
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState([])
  const [activeSection, setActiveSection] = useState('home')
  const [selectedSizes, setSelectedSizes] = useState({})
  const [cartVisible, setCartVisible] = useState(false)

  const pizzas = [
    {
      id: 1,
      name: "Margherita",
      price: { small: 12.99, medium: 15.99, large: 18.99 },
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=300&fit=crop",
      ingredients: "Tomato sauce, mozzarella, basil"
    },
    {
      id: 2,
      name: "Pepperoni",
      price: { small: 15.99, medium: 18.99, large: 21.99 },
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=300&fit=crop",
      ingredients: "Tomato sauce, mozzarella, pepperoni"
    },
    {
      id: 3,
      name: "Hawaiian",
      price: { small: 14.99, medium: 17.99, large: 20.99 },
      rating: 4.6,
      image: "https://dinnerthendessert.com/wp-content/uploads/2023/06/Hawaiian-Pizza-7.jpg",
      ingredients: "Tomato sauce, mozzarella, ham, pineapple"
    },
    {
      id: 4,
      name: "Supreme",
      price: { small: 19.99, medium: 22.99, large: 25.99 },
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300&h=300&fit=crop",
      ingredients: "Tomato sauce, mozzarella, pepperoni, sausage, peppers"
    },
    {
      id: 5,
      name: "Veggie",
      price: { small: 13.99, medium: 16.99, large: 19.99 },
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=300&h=300&fit=crop",
      ingredients: "Tomato sauce, mozzarella, bell peppers, mushrooms"
    },
    {
      id: 6,
      name: "BBQ Chicken",
      price: { small: 17.99, medium: 20.99, large: 23.99 },
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop",
      ingredients: "BBQ sauce, mozzarella, chicken, red onions"
    },
    {
      id: 7,
      name: "Meat Lovers",
      price: { small: 21.99, medium: 24.99, large: 27.99 },
      rating: 4.9,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPr9aVP-EmwovXAUPQB4tDPXRR96ksuWctvg&s",
      ingredients: "Tomato sauce, mozzarella, pepperoni, sausage, bacon"
    },
    {
      id: 8,
      name: "White Pizza",
      price: { small: 16.99, medium: 19.99, large: 22.99 },
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=300&fit=crop",
      ingredients: "White sauce, mozzarella, ricotta, garlic"
    }
  ]

  const events = [
    {
      id: 1,
      title: "Pizza Night Special",
      description: "Buy 2 get 1 free every Friday",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStfjTvPxVt1_r7TcKCfd8jPYy0Ri0glLi9Og&s",
      date: "Every Friday"
    },
    {
      id: 2,
      title: "Family Deal",
      description: "Large pizza + sides + drinks for $39.99",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=200&fit=crop",
      date: "Weekends"
    },
    {
      id: 3,
      title: "Student Discount",
      description: "20% off with valid student ID",
      image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=200&fit=crop",
      date: "All week"
    }
  ]

  const addToCart = (pizza) => {
    const size = selectedSizes[pizza.id] || 'medium'
    const price = pizza.price[size]
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === pizza.id && item.size === size)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === pizza.id && item.size === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      }
      return [...prevCart, { ...pizza, size, price, quantity: 1 }]
    })
  }

  const setSize = (pizzaId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [pizzaId]: size
    }))
  }

  const removeFromCart = (pizzaId, size) => {
    setCart(prevCart => prevCart.filter(item => !(item.id === pizzaId && item.size === size)))
  }

  const updateQuantity = (pizzaId, size, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(pizzaId, size)
      return
    }
    
    setCart(prevCart => 
      prevCart.map(item =>
        item.id === pizzaId && item.size === size 
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
  }

  const toggleFavorite = (pizzaId) => {
    setFavorites(prev =>
      prev.includes(pizzaId)
        ? prev.filter(id => id !== pizzaId)
        : [...prev, pizzaId]
    )
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const PizzaCard = ({ pizza }) => {
    const selectedSize = selectedSizes[pizza.id] || 'medium'
    const currentPrice = pizza.price[selectedSize]
    
    return (
      <div className="bg-gray-800 rounded-2xl p-4 border border-gray-700 hover:border-orange-500 transition-all duration-300 transform hover:scale-105">
        <div className="relative mb-4">
          <img
            src={pizza.image}
            alt={pizza.name}
            className="w-full h-48 object-cover rounded-xl"
          />
          <button
            onClick={() => toggleFavorite(pizza.id)}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-orange-500 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${favorites.includes(pizza.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </button>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">{pizza.name}</h3>
        <p className="text-gray-400 text-sm mb-3">{pizza.ingredients}</p>
        
        {/* Size Selection */}
        <div className="mb-4">
          <label className="text-sm text-gray-400 mb-2 block">Size:</label>
          <div className="flex space-x-2">
            {['small', 'medium', 'large'].map((size) => (
              <button
                key={size}
                onClick={() => setSize(pizza.id, size)}
                className={`px-3 py-1 rounded-lg text-sm ${
                  selectedSize === size
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                } transition-colors capitalize`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-orange-500">${currentPrice}</span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-white text-sm">{pizza.rating}</span>
          </div>
        </div>
        
        <button
          onClick={() => addToCart(pizza)}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-800/95 backdrop-blur-sm border-b border-gray-700 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-orange-500">PizzaHub</div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Menu', 'Events', 'About'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSection(item.toLowerCase())}
                  className={`hover:text-orange-500 transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-orange-500' : 'text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCartVisible(true)}
                className="relative p-2 bg-orange-500 rounded-full hover:bg-orange-600 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                The Fastest
                <br />
                <span className="text-orange-500">Pizza</span> Delivery
              </h1>
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Delicious pizzas delivered hot and fresh to your doorstep in under 30 minutes or it's free!
              </p>
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">Fast delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">4.8 rating</span>
                </div>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-xl transition-colors">
                Order Now
              </button>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
                  alt="Delicious Pizza"
                  className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white p-4 rounded-2xl shadow-xl">
                  <div className="text-2xl font-bold">30%</div>
                  <div className="text-sm">OFF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 px-4 bg-gray-800/50" id="menu">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-orange-500">Menu</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose from our selection of handcrafted pizzas made with the finest ingredients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {pizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
          
          {/* Most Popular Pizza Section */}
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-orange-500">MOST POPULAR PIZZA</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pizzas.slice(0, 4).map((pizza) => (
              <PizzaCard key={`popular-${pizza.id}`} pizza={pizza} />
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 px-4" id="events">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Special <span className="text-orange-500">Events</span>
            </h2>
            <p className="text-gray-400">Don't miss out on our amazing deals and offers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event.id} className="bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-400 mb-4">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-500 font-semibold">{event.date}</span>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 px-4 bg-gray-800/50" id="about">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
              <h2 className="text-4xl font-bold mb-6">
                About <span className="text-orange-500">Us</span>
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                For over 20 years, we've been serving the finest pizzas in town. Our commitment to quality ingredients, 
                traditional recipes, and exceptional service has made us the go-to choice for pizza lovers everywhere.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                From our wood-fired ovens to our hand-tossed dough, every pizza is crafted with passion and precision. 
                We believe that great pizza brings people together, and we're proud to be part of your special moments.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">20+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">50k+</div>
                  <div className="text-sm text-gray-400">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">100k+</div>
                  <div className="text-sm text-gray-400">Pizzas Delivered</div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="relative">
                <img
                  src="https://www.visitgreenwich.org.uk/imageresizer/?image=%2Fdmsimgs%2FPizzaExpress_O2_Interior_1_1009398719.jpg&action=ProductDetailProFullWidth"
                  alt="Our Restaurant"
                  className="w-full rounded-3xl shadow-2xl"
                />
                <div className="absolute bottom-6 left-6 bg-gray-800/90 p-4 rounded-2xl">
                  <h4 className="font-bold text-orange-500 mb-1">Fresh Ingredients</h4>
                  <p className="text-sm text-gray-400">We use only the finest, locally sourced ingredients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-12 px-4 border-t border-gray-700">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">PizzaHub</h3>
              <p className="text-gray-400 mb-4">The fastest pizza delivery in town. Hot, fresh, and always delicious.</p>
              <div className="flex space-x-4">
                {[1, 2, 3].map((social) => (
                  <button key={social} className="w-10 h-10 bg-gray-700 rounded-full hover:bg-orange-500 transition-colors flex items-center justify-center">
                    <span className="text-sm">f</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button className="hover:text-orange-500 transition-colors">Home</button></li>
                <li><button className="hover:text-orange-500 transition-colors">Menu</button></li>
                <li><button className="hover:text-orange-500 transition-colors">About</button></li>
                <li><button className="hover:text-orange-500 transition-colors">Events</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">123 Pizza Street, City</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">info@pizzahub.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Opening Hours</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <div className="flex justify-between">
                  <span>Mon - Thu:</span>
                  <span>11AM - 11PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri - Sat:</span>
                  <span>11AM - 12AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>12PM - 10PM</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PizzaHub. All rights reserved. Made with ❤️ for pizza lovers.</p>
          </div>
        </div>
      </footer>

      {/* Cart Modal */}
      {cartVisible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">Your Order</h3>
              <button 
                onClick={() => setCartVisible(false)}
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="bg-gray-700 rounded-xl p-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{item.name}</h4>
                          <p className="text-gray-400 text-sm capitalize">Size: {item.size}</p>
                          <p className="text-orange-500 font-bold">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-500 transition-colors"
                          >
                            -
                          </button>
                          <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-600 flex justify-between items-center">
                        <span className="text-gray-400">Subtotal:</span>
                        <span className="text-white font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-700">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-bold text-white">Total:</span>
                  <span className="text-xl font-bold text-orange-500">${getCartTotal()}</span>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default PizzaDeliveryWebsite