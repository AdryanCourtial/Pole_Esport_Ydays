import './Popin.css'
import Darkness from './Darkness/Darkness'
import  ReactDOM  from 'react-dom'
import { ReactElement } from 'react'

interface Props {
    children: ReactElement
    setTogglePopin: () => void
    isOpen: boolean
}

const Popin: React.FC<Props> = ({ children, setTogglePopin, isOpen }) => {

    if (isOpen) {
        return ReactDOM.createPortal(
                <Darkness 
                setTogglePopin={setTogglePopin}
                >
                    <div className='content-popin' onClick={(e) => e.stopPropagation()}>
                        { children }
                    </div>
                </Darkness>,
            document.body
        )
    } else {
        return null
    }

}

export default Popin