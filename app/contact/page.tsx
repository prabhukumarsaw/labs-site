import { ScrollAnimation } from "@/components/scroll-animation"
import { Button } from "@/components/ui/button"
import { submitContactForm } from "@/lib/actions"
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react"

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with the NovaSoft team for inquiries, support, or partnership opportunities.",
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <ScrollAnimation>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Let's talk more.</h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-lg">
            Have a project in mind or need a demo of our products? We're here to help you navigate the future of software.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Email us</h3>
                <p className="text-muted-foreground">hello@novasoft.example.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Call us</h3>
                <p className="text-muted-foreground">+372 555 1234</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Our Studio</h3>
                <p className="text-muted-foreground">Volta 1, 10412 Tallinn, Estonia</p>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="bg-muted/30 p-8 md:p-12 rounded-[2.5rem] border border-white/5 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <MessageSquare className="w-24 h-24" />
            </div>
            
            <form action={submitContactForm} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium ml-1">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium ml-1">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium ml-1">How can we help?</label>
                <textarea 
                  id="message" 
                  name="message" 
                  required 
                  rows={5}
                  className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us about your project/inquiry..."
                ></textarea>
              </div>
              
              <Button type="submit" size="lg" className="w-full rounded-2xl h-14 text-lg">
                 Send Inquiry
              </Button>
            </form>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  )
}
