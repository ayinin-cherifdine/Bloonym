import { useState, useEffect } from 'react';
import { ShoppingCart, MapPin, X, Plus, Minus } from 'lucide-react';
import {
  PRODUCTS,
  DISTRIBUTORS,
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  saveOrder,
  generateOrderCode,
  type Product,
  type CartItem,
  type ProductVariant
} from '../utils/storage';

export function Shop() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedDistributor, setSelectedDistributor] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderCode, setOrderCode] = useState('');
  const [selectedVariantProduct, setSelectedVariantProduct] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');

  useEffect(() => {
    setCart(getCart());
  }, []);

  const currentProduct = selectedVariantProduct
    ? PRODUCTS.find(p => p.id === selectedVariantProduct)
    : null;

  const brands = currentProduct?.variants
    ? Array.from(new Set(currentProduct.variants.map(v => v.brand)))
    : [];

  const types = currentProduct?.variants && selectedBrand
    ? Array.from(new Set(
        currentProduct.variants
          .filter(v => v.brand === selectedBrand)
          .map(v => v.type)
          .filter(Boolean) as string[]
      ))
    : [];

  const selectedVariant = currentProduct?.variants?.find(
    v => v.brand === selectedBrand && v.type === selectedType
  );

  const handleAddVariantToCart = () => {
    if (!selectedVariant) return;

    const variantKey = `${selectedVariantProduct}::${selectedVariant.id}`;
    const cart = getCart();
    const existing = cart.find(item => item.productId === variantKey);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ productId: variantKey, quantity: 1 });
    }

    localStorage.setItem('bloonym_cart', JSON.stringify(cart));
    setCart(cart);
    setSelectedVariantProduct(null);
    setSelectedBrand('');
    setSelectedType('');
  };

  const handleAddToCart = (productId: string, product: Product) => {
    if (product.variants) {
      setSelectedVariantProduct(productId);
    } else {
      addToCart(productId);
      setCart(getCart());
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, quantity);
    }
    setCart(getCart());
  };

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId);
    setCart(getCart());
  };

  const getProductName = (productId: string): string => {
    if (productId.includes('::')) {
      const [baseId, variantId] = productId.split('::');
      const product = PRODUCTS.find(p => p.id === baseId);
      const variant = product?.variants?.find(v => v.id === variantId);
      if (variant) {
        return `${product?.name} - ${variant.brand} ${variant.type}`;
      }
    }
    return PRODUCTS.find(p => p.id === productId)?.name || '';
  };

  const getProductPrice = (productId: string): number => {
    if (productId.includes('::')) {
      const [baseId, variantId] = productId.split('::');
      const product = PRODUCTS.find(p => p.id === baseId);
      const variant = product?.variants?.find(v => v.id === variantId);
      return variant?.price || 0;
    }
    return PRODUCTS.find(p => p.id === productId)?.price || 0;
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + (getProductPrice(item.productId) * item.quantity);
    }, 0);
  };

  const handleCompleteOrder = () => {
    if (!selectedDistributor) return;

    const code = generateOrderCode();
    const order = {
      id: Date.now().toString(),
      items: cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        name: getProductName(item.productId),
        price: getProductPrice(item.productId)
      })),
      total: getCartTotal(),
      code,
      distributor: selectedDistributor,
      date: new Date().toISOString(),
      used: false
    };

    saveOrder(order);
    setOrderCode(code);
    clearCart();
    setCart([]);
    setOrderComplete(true);
  };

  if (selectedVariantProduct && currentProduct?.variants) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => {
            setSelectedVariantProduct(null);
            setSelectedBrand('');
            setSelectedType('');
          }}
          className="flex items-center gap-2 text-gray-600 hover:text-[#0078B8] mb-6 transition-colors"
        >
          ← Retour
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {currentProduct.name}
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Marque
            </label>
            <div className="grid grid-cols-2 gap-2">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => {
                    setSelectedBrand(brand);
                    setSelectedType('');
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedBrand === brand
                      ? 'bg-[#0078B8] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {selectedBrand && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                {currentProduct.id === '1' ? 'Type' : 'Taille'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {types.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedType === type
                        ? 'bg-[#0078B8] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedVariant && (
            <div className="mb-6 p-4 bg-[#F0F4F7] rounded-lg">
              <p className="text-sm text-gray-600">Prix</p>
              <p className="text-2xl font-bold text-[#0078B8]">
                {selectedVariant.price.toFixed(2)} €
              </p>
            </div>
          )}

          <button
            onClick={handleAddVariantToCart}
            disabled={!selectedVariant}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              selectedVariant
                ? 'bg-[#0078B8] text-white hover:bg-[#005fa3]'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    const distributor = DISTRIBUTORS.find(d => d.id === selectedDistributor);
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-500 bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Commande Confirmée !</h2>
          <div className="bg-[#F0F4F7] rounded-xl p-6 mb-6">
            <p className="text-sm text-gray-600 mb-3">Ton code de retrait :</p>
            <p className="text-4xl font-bold text-[#0078B8] tracking-wider mb-4">{orderCode}</p>
            <p className="text-sm text-gray-600">
              Ce code est à usage unique. Note-le bien !
            </p>
          </div>
          <div className="text-left bg-white border border-gray-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Point de retrait :</h3>
            <p className="text-gray-700">{distributor?.name}</p>
            <p className="text-gray-600 text-sm">{distributor?.address}</p>
            <p className="text-gray-600 text-sm">{distributor?.city}</p>
          </div>
          <button
            onClick={() => {
              setOrderComplete(false);
              setShowCheckout(false);
              setSelectedDistributor('');
            }}
            className="w-full bg-[#0078B8] text-white py-3 rounded-lg font-semibold hover:bg-[#005fa3] transition-colors"
          >
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => setShowCheckout(false)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#0078B8] mb-6 transition-colors"
        >
          ← Retour au panier
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Récapitulatif</h2>
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              {cart.map(item => (
                <div key={item.productId} className="flex justify-between py-3 border-b last:border-b-0">
                  <div>
                    <p className="font-medium text-gray-900">{getProductName(item.productId)}</p>
                    <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {(getProductPrice(item.productId) * item.quantity).toFixed(2)} €
                  </p>
                </div>
              ))}
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Total</span>
                <span className="text-[#0078B8]">{getCartTotal().toFixed(2)} €</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              <MapPin className="inline w-6 h-6 mr-2" />
              Point de retrait
            </h2>
            <div className="space-y-3">
              {DISTRIBUTORS.map(distributor => (
                <button
                  key={distributor.id}
                  onClick={() => setSelectedDistributor(distributor.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all ${
                    selectedDistributor === distributor.id
                      ? 'bg-[#0078B8] text-white shadow-lg'
                      : 'bg-white hover:shadow-md'
                  }`}
                >
                  <p className="font-semibold mb-1">{distributor.name}</p>
                  <p className={`text-sm ${
                    selectedDistributor === distributor.id ? 'text-white opacity-90' : 'text-gray-600'
                  }`}>
                    {distributor.address}
                  </p>
                  <p className={`text-sm ${
                    selectedDistributor === distributor.id ? 'text-white opacity-90' : 'text-gray-600'
                  }`}>
                    {distributor.city}
                  </p>
                </button>
              ))}
            </div>

            <button
              onClick={handleCompleteOrder}
              disabled={!selectedDistributor}
              className={`w-full mt-6 py-4 rounded-xl font-semibold transition-colors ${
                selectedDistributor
                  ? 'bg-[#0078B8] text-white hover:bg-[#005fa3]'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              Payer à la borne
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Boutique</h1>
          <p className="text-gray-600">Commande en toute discrétion</p>
        </div>
        <button
          onClick={() => setShowCart(true)}
          className="relative px-6 py-3 bg-[#0078B8] text-white rounded-lg hover:bg-[#005fa3] transition-colors flex items-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          Panier
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-white text-[#0078B8] rounded-full flex items-center justify-center text-sm font-bold">
              {cart.length}
            </span>
          )}
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-[#0078B8] bg-opacity-10 text-[#0078B8] text-xs font-semibold rounded-full">
                {product.category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#0078B8]">{product.price.toFixed(2)} €</span>
              <button
                onClick={() => handleAddToCart(product.id, product)}
                className="px-4 py-2 bg-[#0078B8] text-white rounded-lg hover:bg-[#005fa3] transition-colors"
              >
                Ajouter
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">En stock: {product.stock}</p>
          </div>
        ))}
      </div>

      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Mon Panier</h2>
              <button
                onClick={() => setShowCart(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-96">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Ton panier est vide</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.productId} className="flex items-center gap-4 p-4 bg-[#F0F4F7] rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{getProductName(item.productId)}</h4>
                        <p className="text-sm text-gray-600">{getProductPrice(item.productId).toFixed(2)} €</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                          className="p-1 bg-white rounded hover:bg-gray-100"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                          className="p-1 bg-white rounded hover:bg-gray-100"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.productId)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-[#0078B8]">
                    {getCartTotal().toFixed(2)} €
                  </span>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  className="w-full py-3 bg-[#0078B8] text-white rounded-lg font-semibold hover:bg-[#005fa3] transition-colors"
                >
                  Commander
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
