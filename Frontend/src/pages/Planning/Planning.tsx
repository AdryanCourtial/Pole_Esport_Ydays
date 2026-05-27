import React from 'react'
import './Planning.css'
import MainLayout from '../../layouts/MainLayout/MainLayout'
import Agenda from './Agenda/Agenda'

const Planning: React.FC = () => {

    return (
        <MainLayout>
            <main>
                <h1> Planning des évènements </h1>
                <Agenda />
            </main>
        </MainLayout>
    )
}

export default Planning