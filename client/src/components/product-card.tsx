import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Product } from "@shared/schema";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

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

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="aspect-square overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        </Link>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge className={`text-xs font-medium px-2 py-1 ${getCategoryColor(product.category)}`}>
            {product.category.split(' ')[0]}
          </Badge>
          <div className="flex items-center text-yellow-400">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm text-gray-600 ml-1">
              {product.rating}
            </span>
          </div>
        </div>
        
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 font-[Montserrat] hover:text-primary cursor-pointer">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="font-bold text-xl text-primary font-[Montserrat]">
            {formatPrice(product.price)}
          </span>
          <Button
            onClick={() => addToCart(product.id)}
            className="bg-primary text-white hover:bg-primary/90"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
