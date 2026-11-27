import { HomeIcon, BellIcon } from '@heroicons/react/24/outline';

 const Navbar=()=> {
  return (
    <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          
          <div className="flex-shrink-0">
            <h1 className="text-white font-bold text-xl tracking-wide">
              Finansio
            </h1>
          </div>

         
          <div className="flex space-x-6">
            <button className="text-white hover:text-blue-200 transition">
              <HomeIcon className="h-6 w-6" />
            </button>
            <button className="text-white hover:text-blue-200 transition relative">
              <BellIcon className="h-6 w-6" />
              
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-1">
                
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}


export default Navbar;