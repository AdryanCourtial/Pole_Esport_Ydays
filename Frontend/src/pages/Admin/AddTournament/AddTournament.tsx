import { CTA } from '../../../components/common/Input/Cta/Cta'
// import { TextInput } from '../../../components/common/Input/TextInput/TextInput'
// import { MultipleSelect } from '../../../components/common/MultipleSelect/MultipleSelect';
import AdminLayout from '../../../layouts/AdminLayout/AdminLayout'
import './AddTournament.css'
// import { useState } from 'react';

const AddTournament: React.FC = () => {

    // const [games, setGames] = useState([
    //     { id: '1', label: 'Jeu 1' },
    //     { id: '2', label: 'Jeu 2' },
    //     { id: '3', label: 'Jeu 3' }
    // ]);
    // const [selectedGames, setSelectedGames] = useState<string[]>(['1']);

    // const handleAddGame = () => {
    //     const newId = `${games.length + 1}`;
    //     setGames([...games, { id: newId, label: `Jeu ${newId}` }]);
    //     setSelectedGames([...selectedGames, newId]);
    // };

    // const handleRemoveGame = (id: string) => {
    //     setSelectedGames(selectedGames.filter(gameId => gameId !== id));
    // };

    return (
        <AdminLayout>
            <h1>Ajouter un Tournoi</h1>
                <div className="add-tournament-container">

                {/* <TextInput 
                    label="Nom du tournoi" 
                    placeholder="Entrez le nom du tournoi" 
                    error={undefined}
                    type='text'
                />

                <TextInput 
                    label="Description du tournoi" 
                    placeholder="Entrez la description du tournoi" 
                    error={undefined}
                    type='text'
                />

                <TextInput 
                    label="Condition de participation du tournoi" 
                    placeholder="Entrez la condition de participation du tournoi" 
                    error={undefined}
                    type='text'
                />

                <MultipleSelect 
                    items={selectedGames.map(id => games.find(g => g.id === id)!)}
                    onAdd={handleAddGame}
                    onRemove={handleRemoveGame}
                    label="Jeux du tournoi"
                >
                    <select>
                        {games.map(game => (
                            <option key={game.id} value={game.id}>{game.label}</option>
                        ))}
                    </select>
                </MultipleSelect>

                <TextInput 
                    label="Date de début du tournoi" 
                    placeholder="Entrez la date de début du tournoi" 
                    error={undefined}
                    type='date'
                />

                <TextInput 
                    label="Date de  d'enregistrement du tournoi" 
                    placeholder="Entrez la date de début d'enregistrement du tournoi" 
                    error={undefined}
                    type='date'
                />

                <TextInput 
                    label="Date de Fin d'enregistrement du tournoi" 
                    placeholder="Entrez la date de fin d'enregistrement du tournoi" 
                    error={undefined}
                    type='date'
                />

                <TextInput 
                    label="Nombre de joueur maximum du tournoi" 
                    placeholder="Entrez le nombre maximum de joueurs pour le tournoi" 
                    error={undefined}
                    type='number'
                />

                <TextInput 
                    label="Nombre de joueur maximum par équipe" 
                    placeholder="Entrez le nombre maximum de joueurs pour le tournoi" 
                    error={undefined}
                    type='number'
                /> */}


            </div>

            <CTA variant="primary" state="default" fullWidth>
                Créer le tournoi
            </CTA>
        </AdminLayout>
    )
}

export default AddTournament