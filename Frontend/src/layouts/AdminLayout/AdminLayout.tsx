import SideAdmin from '../SideAdmin/SideAdmin'
import './AdminLayout.css'
import { NAV } from './RouterAdmin'

interface Props {
    children: React.ReactNode
}

const AdminLayout: React.FC<Props> = ({ children }) => {
    return (
        <div className='admin-layout'>
            <SideAdmin navItems={NAV} />
            <div className='admin-content'>
                { children }
            </div>
        </div>
    )
}

export default AdminLayout