import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Send, MessageCircle, Calendar } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@boostactivity.fr",
    link: "mailto:contact@boostactivity.fr",
  },
  {
    icon: MapPin,
    title: "Adresse",
    value: "Carrières-sur-Seine, Île-de-France",
    link: null,
  },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    const subject = encodeURIComponent(`Contact de ${formData.name} via boostactivity.fr`);
    const body = encodeURIComponent(
      `Nom : ${formData.name}\nEmail : ${formData.email}\nTéléphone : ${formData.phone || "Non renseigné"}\n\nMessage :\n${formData.message}`
    );
    window.open(`mailto:contact@boostactivity.fr?subject=${subject}&body=${body}`, "_self");

    toast({
      title: "Redirection vers votre messagerie",
      description: "Votre client email va s'ouvrir avec le message pré-rempli.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Contactez{" "}
            <span className="text-gradient">Nous</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Parlons de votre projet et découvrons ensemble comment nous pouvons
            vous aider à atteindre vos objectifs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="p-6 gradient-card border-border hover:shadow-soft transition-smooth animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {info.link ? (
                  <a href={info.link} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl gradient-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-bounce">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{info.title}</div>
                      <div className="font-medium group-hover:text-blue-600 transition-smooth">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-secondary flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{info.title}</div>
                      <div className="font-medium">{info.value}</div>
                    </div>
                  </div>
                )}
              </Card>
            ))}

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/33XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-green-200 bg-green-50 hover:bg-green-100 transition-smooth group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-bounce">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-medium text-green-800">Discuter sur WhatsApp</div>
                <div className="text-sm text-green-600">Réponse rapide</div>
              </div>
            </a>

            {/* Calendly Button */}
            <a
              href="https://calendly.com/boostactivity"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 transition-smooth group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-bounce">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-medium text-blue-800">Réserver un appel</div>
                <div className="text-sm text-blue-600">Choisissez votre créneau</div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 p-8 gradient-card border-border shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                    className="border-border focus:border-blue-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jean.dupont@exemple.fr"
                    required
                    className="border-border focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+33 6 12 34 56 78"
                  className="border-border focus:border-blue-600"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Parlez-nous de votre projet..."
                  required
                  rows={6}
                  className="border-border focus:border-blue-600 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gradient-primary text-white shadow-medium hover:shadow-strong transition-smooth group"
              >
                Envoyer le message
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
