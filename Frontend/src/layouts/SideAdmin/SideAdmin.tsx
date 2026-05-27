import { NavLink } from 'react-router-dom'
import './SideAdmin.css'
import { NavItem } from '../AdminLayout/RouterAdmin'

interface Props {
    navItems: NavItem[],
}

const SideAdmin: React.FC<Props> = ({ navItems }) => {
    return (
        <div className='side-admin'>
            {navItems.map((item, index) => (
                <NavLink to={'/admin/' + item.path}
                    className='side-admin-item' 
                    key={index} 
                >
                    {item.name}
                </NavLink>
            ))}
        </div>
    )
}

export default SideAdmin