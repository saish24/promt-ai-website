import { Leaf, Shield, Truck } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "Certified organic ingredients sourced from sustainable farms worldwide",
      bgColor: "bg-accent/10",
      iconColor: "text-accent"
    },
    {
      icon: Shield,
      title: "Third-Party Tested",
      description: "Rigorous testing ensures purity, potency, and safety in every product",
      bgColor: "bg-trust/10",
      iconColor: "text-trust"
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      description: "Free shipping on orders over $50 with 2-3 day delivery",
      bgColor: "bg-secondary/10",
      iconColor: "text-secondary"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <feature.icon className={`${feature.iconColor} w-8 h-8`} />
              </div>
              <h3 className="font-semibold text-xl mb-3 font-[Montserrat]">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
