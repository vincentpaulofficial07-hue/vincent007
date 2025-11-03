import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Mail, Instagram, Youtube, Twitter } from "lucide-react";

const pricingTiers = [
  {
    id: 1,
    name: "STARTER",
    price: "$500",
    features: [
      "Up to 3 minutes",
      "Basic color grading",
      "2 revision rounds",
      "1-week delivery",
      "HD export",
    ],
  },
  {
    id: 2,
    name: "PROFESSIONAL",
    price: "$1,500",
    features: [
      "Up to 10 minutes",
      "Advanced color grading",
      "5 revision rounds",
      "3-day delivery",
      "4K export",
      "Motion graphics",
    ],
    featured: true,
  },
  {
    id: 3,
    name: "CINEMATIC",
    price: "$3,500",
    features: [
      "Unlimited length",
      "Cinema-grade grading",
      "Unlimited revisions",
      "Priority delivery",
      "8K export",
      "Advanced VFX",
      "Sound design",
    ],
  },
];

export default function PricingContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    try {
      // In production, this would send to vincentpaulofficial07@gmail.com
      console.log("Form submitted:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <div className="relative min-h-screen bg-black py-20 px-6">
      {/* Pricing Section */}
      <div className="max-w-7xl mx-auto mb-32">
        <motion.h2
          className="text-6xl md:text-7xl font-bold text-white text-center mb-16 font-['Montserrat']"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-red-600">PRICING</span> PLANS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              className={`relative bg-[#111111] rounded-lg p-8 ${
                tier.featured ? "border-2 border-red-600" : ""
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                initial={{ boxShadow: "0 0 0px rgba(255, 0, 0, 0)" }}
                whileHover={{
                  boxShadow: "0 0 30px rgba(255, 0, 0, 0.6)",
                }}
                transition={{ duration: 0.3 }}
              />

              <h3 className="text-3xl font-bold text-white mb-4 font-['Montserrat']">
                {tier.name}
              </h3>
              <p className="text-5xl font-bold text-red-600 mb-8">
                {tier.price}
              </p>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="text-gray-300 flex items-center">
                    <span className="text-red-600 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-6">
                GET STARTED
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="text-6xl md:text-7xl font-bold text-white text-center mb-16 font-['Montserrat']"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-red-600">GET IN</span> TOUCH
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-[#111111] rounded-lg p-8 space-y-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <Input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-black border-gray-800 text-white focus:border-red-600"
            />
          </div>

          <div>
            <Input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-black border-gray-800 text-white focus:border-red-600"
            />
          </div>

          <div>
            <Textarea
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={6}
              className="bg-black border-gray-800 text-white focus:border-red-600"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-6 text-lg"
          >
            SEND MESSAGE
          </Button>

          {status === "success" && (
            <motion.p
              className="text-green-500 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Message sent successfully!
            </motion.p>
          )}

          {status === "error" && (
            <motion.p
              className="text-red-500 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Something went wrong. Please try again.
            </motion.p>
          )}
        </motion.form>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center gap-6 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {[
            { Icon: Mail, href: "mailto:vincentpaulofficial07@gmail.com" },
            { Icon: Instagram, href: "https://instagram.com" },
            { Icon: Youtube, href: "https://youtube.com" },
            { Icon: Twitter, href: "https://twitter.com" },
          ].map(({ Icon, href }, index) => (
            <motion.a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111111] p-4 rounded-full"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                whileHover={{
                  filter: "drop-shadow(0 0 10px rgba(255, 0, 0, 0.8))",
                }}
              >
                <Icon className="w-6 h-6 text-white" />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
