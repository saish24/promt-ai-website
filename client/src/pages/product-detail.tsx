import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Star, ShoppingCart, Truck, Shield, Leaf, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { ProductWithReviews } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart";

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const { data: product, isLoading, error } = useQuery<ProductWithReviews>({
    queryKey: ["/api/products", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="aspect-square bg-gray-200 rounded-xl"></div>
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-soft-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 font-[Montserrat]">Product Not Found</h1>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Energy & Vitality": "bg-accent/10 text-accent",
      "Immune Support": "bg-trust/10 text-trust",
      "Digestive Health": "bg-secondary/10 text-secondary",
      "Heart Health": "bg-trust/10 text-trust",
      "Stress & Mood": "bg-accent/10 text-accent",
      "Beauty & Wellness": "bg-secondary/10 text-secondary",
      "Sleep & Recovery": "bg-trust/10 text-trust",
      "Daily Essentials": "bg-accent/10 text-accent",
    };
    return colors[category] || "bg-gray-100 text-gray-600";
  };

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
  };

  return (
    <div className="min-h-screen bg-soft-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Image */}
          <div className="aspect-square">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className={`${getCategoryColor(product.category)} mb-3`}>
                {product.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 font-[Montserrat]">
                {product.name}
              </h1>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.averageRating || parseFloat(product.rating || "0"))
                          ? "fill-current"
                          : ""
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.averageRating?.toFixed(1) || product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              <div className="text-3xl font-bold text-primary font-[Montserrat]">
                {formatPrice(product.price)}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="rounded-r-none"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 border-x">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-l-none"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Add to Cart */}
              <Button
                onClick={handleAddToCart}
                className="w-full bg-primary text-white hover:bg-primary/90 text-lg py-6"
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart - {formatPrice(parseFloat(product.price) * quantity)}
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Leaf className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-sm text-gray-600">100% Organic</p>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 text-trust mx-auto mb-2" />
                <p className="text-sm text-gray-600">Third-Party Tested</p>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-gray-600">Free Shipping</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="mt-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 font-[Montserrat]">Product Benefits</h3>
                  <ul className="space-y-1">
                    {product.benefits?.map((benefit, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {product.directions && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2 font-[Montserrat]">Directions</h3>
                    <p className="text-gray-700">{product.directions}</p>
                  </div>
                )}
                
                {product.servingsPerContainer && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2 font-[Montserrat]">Servings</h3>
                    <p className="text-gray-700">{product.servingsPerContainer} servings per container</p>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="ingredients" className="mt-6">
                <h3 className="font-semibold text-lg mb-4 font-[Montserrat]">Active Ingredients</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {product.ingredients?.map((ingredient, index) => (
                    <Badge key={index} variant="outline" className="justify-center py-2">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6">
                <h3 className="font-semibold text-lg mb-4 font-[Montserrat]">Customer Reviews</h3>
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-6">
                    {product.reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{review.customerName}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">Verified</Badge>
                            )}
                          </div>
                          <div className="flex items-center text-yellow-400">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
