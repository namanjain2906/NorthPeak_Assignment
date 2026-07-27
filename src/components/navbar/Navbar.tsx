import NavLinks from './NavLinks.tsx'

const Navbar = () => {
  return (
    <header>
      <nav className='flex justify-around items-center fixed top-0 left-0 right-0 px-4 py-2 z-50 '>
        <div>Logo</div>
        <NavLinks />
        <div>
          <button>Connect with us</button>
        </div>
      </nav>
    </header>

  )
}

export default Navbar