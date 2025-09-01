import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { useSelector } from 'react-redux'
export default function Navbar() {
  const length = useSelector((state) => state.cart.length)
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          NewStore
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-xl" />
            <span className="absolute -top-2 -right-3 bg-primary text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
             {length}
            </span>
          </Link>
<Link to={"/form/list"} className='hover:text-primary transition-colors'>
Form
</Link>

        </div>
      </div>
    </nav>
  )
}