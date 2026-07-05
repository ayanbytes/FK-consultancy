import { Mail, MapPin, Phone, Clock, MessageSquare } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact Us | FK Consultancy",
  description: "Get in touch with FK Consultancy for your career needs.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Get in Touch</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          We are here to help. Reach out to us via WhatsApp, phone, or email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h2>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-brand-green/10 p-3 rounded-xl mr-4">
                <MapPin className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Office Location</h3>
                <p className="text-slate-600 leading-relaxed">
                  New Delhi,<br />
                  Delhi, India
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-brand-green/10 p-3 rounded-xl mr-4">
                <Phone className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Phone / WhatsApp</h3>
                <p className="text-slate-600">
                  <a href="tel:+919873206339" className="hover:text-brand-green transition-colors">+91 98732 06339</a>
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-brand-green/10 p-3 rounded-xl mr-4">
                <Mail className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Email Address</h3>
                <p className="text-slate-600">
                  <a href="mailto:contact@fkconsultancy.com" className="hover:text-brand-green transition-colors">contact@fkconsultancy.com</a>
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-brand-green/10 p-3 rounded-xl mr-4">
                <Clock className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Working Hours</h3>
                <p className="text-slate-600">
                  Monday - Saturday<br />
                  10:00 AM - 7:00 PM (IST)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-white border border-slate-200 shadow-xl p-8 md:p-10 rounded-3xl flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-brand-green/10 blur-3xl rounded-full"></div>
          
          <div className="relative z-10 text-center">
            <div className="h-20 w-20 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="h-10 w-10 text-brand-green" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Fastest Way to Reach Us</h3>
            <p className="text-slate-600 mb-8">
              Skip the forms. Message us directly on WhatsApp and get a response within minutes during working hours.
            </p>
            
            <Link 
              href="https://wa.me/919873206339"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex justify-center items-center px-8 py-4 text-lg font-bold text-white bg-brand-green rounded-xl hover:bg-brand-green-hover transition-all shadow-[0_0_20px_rgba(18,140,126,0.3)]"
            >
              Start WhatsApp Chat
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
