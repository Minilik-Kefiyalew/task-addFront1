export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Tasker - Task Management Application</p>
        <p className="text-gray-400 text-sm mt-2">Manage your tasks efficiently and boost your productivity</p>
      </div>
    </footer>
  )
}