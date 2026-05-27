import { useEffect, useState } from 'react'
import { daysFr, FormatDate, getMonthDaysFromDate, getTheLastDayOfMonth, ParseDateToHourString, ParseDateToString } from '../../../utils/utils'
import './Agenda.css'
import { FetchTournament } from '../../../api/tounament'
import { Tournament } from '../../../interfaces/tounrnament'
import Pins from '../../../components/common/Pins/Pins'
import Popin from '../../../components/common/Popin/Popin'
import { useNavigate } from "react-router-dom";

const Agenda: React.FC = () => {

    const [year, setYear] = useState<number>(new Date().getFullYear())
    const [month, setMonth] = useState<number>(new Date().getMonth())
    const [agenda, setAgenda] = useState<any[]>([])
    const [arrayTournament, setArrayTournament] = useState<Tournament[]>([])

    const [dayPopin, setDayPopin] = useState<boolean>(false)
    const [popinDate, setPopinDate] = useState<Date>(new Date())

    const navigate = useNavigate();

    const redirectToTournament = (id: string) => {
        navigate('/tournament/' + id)
    }

    const generateAgenda = () => {
        const start = getTheLastDayOfMonth(year, month)
        setAgenda(getMonthDaysFromDate(start, month))
    }

    const getTournamentByDate = (date: Date) => {
        return arrayTournament.filter((tournament) => {
            const tournamentDate = new Date(tournament.tournamentDate)
            return tournamentDate.getDate() === date.getDate() &&
                   tournamentDate.getMonth() === date.getMonth() &&
                   tournamentDate.getFullYear() === date.getFullYear()
        })
    }

    const fetchTournaments = async () => {
            FetchTournament.getAllTournament().then((value) => {
            setArrayTournament(value)
        })
    }

    const { month: monthS, year: yearS} = ParseDateToString(new Date(year, month))

    const toggleDayPopin = (date?: Date) => {
        if (date) {
            setPopinDate(date)
        }

        setDayPopin(!dayPopin)
    }

    const carouselMonth = (direction: 'next' | 'prev') => {
        const change = direction === 'next' ? 1 : -1
        let newMonth = month + change

        if (newMonth > 11) {
            setMonth(0)
            setYear(year + 1)
        } else if (newMonth < 0) {
            setMonth(11)
            setYear(year - 1)
        } else {
            setMonth(newMonth)
        }
    }

    useEffect(() => {
        Promise.all([fetchTournaments()]).then(() => {
            generateAgenda()
        })
    }, [month])
    return (

        <div className='agenda'>

            <div className='month-navigation'>
                <div onClick={() => carouselMonth('prev')}> {'<'} </div>
                <h2>{monthS} {yearS}</h2>
                <div onClick={() => carouselMonth("next")}> {'>'} </div>
            </div>

            <div className='container-agenda'>

                {/* Header */}
                {daysFr.map((value, index) => (
                    <div key={index} className='header-agenda'>
                        {value.slice(0,3)}
                    </div>
                ))}

                {/* Days */}
                {agenda.map((value, index) => (
                    <div key={index} className='day-agenda' onClick={() => toggleDayPopin(value.date)} style={{ 
                        opacity: value.offset ? 0.3 : 1,
                    }}>
                        <div className='label-day-agenda'>
                            {value.date.getDate()}
                        </div>
                        <div>
                            {getTournamentByDate(value.date).map((tournament, idx) => (
                                <div className='tournament-label' key={idx}>
                                    <Pins style={{ width: 8, height: 8 }} />
                                    <div key={idx} className='tournament-agenda'>
                                        {'Tournoi ' + tournament.name}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <Popin isOpen={dayPopin} setTogglePopin={() => toggleDayPopin()}>
                <div className='popin-day'>
                    <h3> Tournois du {FormatDate(popinDate.toString())} </h3>
                    {getTournamentByDate(popinDate).map((tournament, idx) => (
                        <div key={idx} className='popin-tournament-agenda'>
                            <p>
                                {'Tournoi ' + tournament.name}
                                {' ' + ParseDateToHourString(new Date(tournament.tournamentDate))}
                            </p>
                            <span onClick={() => redirectToTournament(tournament.id!)}>
                                {`voir plus`}
                            </span>
                        </div>
                    ))}
                </div>
            </Popin>

        </div>
    )
}

export default Agenda