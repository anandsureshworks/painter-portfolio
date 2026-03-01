export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Artist Portfolio. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-700 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gray-700 transition-colors">Twitter</a>
          <a href="#" className="hover:text-gray-700 transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
