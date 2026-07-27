import { ChevronDown } from 'lucide-react'
import { navItems } from './navData'

const NavLinks = () => {
  return (
    <div className='bg-(--light-secondary-color)/40 border border-(--dark-secondary-color) backdrop-blur-2xl rounded-full w-fit px-2 py-4'>
        {navItems.map((item)=> (
            <a key={item.href} href={item.href} className='px-4 py-2 hover:cursor-pointer focus:border focus:bg-(--dark-secondary-color)/30 focus:font-medium focus:text-(--text-muted) border-(--dark-secondary-color)  rounded-full '>{item.label} {item.dropdown && <ChevronDown className='w-4 h-4 inline-block' />}</a>
        ))}
    </div>
  )
}

export default NavLinks