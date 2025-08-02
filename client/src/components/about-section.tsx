import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const benefits = [
    {
      title: "Certified Organic",
      description: "All ingredients are certified organic and sustainably sourced"
    },
    {
      title: "Third-Party Tested",
      description: "Independent lab testing ensures quality and safety"
    },
    {
      title: "Expert Formulated",
      description: "Developed by nutritionists and health professionals"
    }
  ];

  return (
    <section id="about" className="py-16 bg-soft-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-bold text-3xl md:text-4xl text-charcoal mb-6 font-[Montserrat]">
              Committed to Your Natural Wellness Journey
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              At Crescent Enterprises, we believe that nature provides the best foundation for optimal health.
              Our carefully sourced organic supplements are crafted with the highest quality ingredients,
              rigorously tested for purity and potency.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-accent w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg font-[Montserrat]">{benefit.title}</h4>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-first lg:order-last">
            <img
              src="https://images.unsplash.com/photo-1560493676-04071c5f467b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Organic farming practices at our sustainable partner farms"
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
