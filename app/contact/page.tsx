import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact</h1>
      <p className="text-gray-600 mb-8">
        Interested in a painting or just want to say hello? Fill out the form below and I&apos;ll get back to you.
      </p>
      <ContactForm />
    </div>
  );
}
