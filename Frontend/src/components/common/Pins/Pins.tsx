import './Pins.css'

interface Props {
    style: React.CSSProperties
}

const Pins: React.FC<Props> = ({ style }) => {

    return (
        <div className='pins' {...{style}} />
    )
}

export default Pins;