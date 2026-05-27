import './App.css'
import Home from './pages/Home/Home.tsx'
import { Routes, Route } from 'react-router-dom';
import Signin from './pages/Signin/Signin.tsx';
import Articles from './pages/Articles/Articles.tsx';
import Tournois from './pages/Tournois/Tournament.tsx';
import Profil from './pages/Profil/Profil.tsx';
import TournamentInscription from './pages/Tournois/TournamentInscription/TournoisInscription.tsx';
import TournamentDescription from './pages/Tournois/TournamentDescription/TournamentDescription.tsx';
import CompletedProfil from './pages/Completed-Profil/CompletedProfil.tsx';
import Planning from './pages/Planning/Planning.tsx';
import RoleAdmin from './layouts/RoleAdmin/RoleAdmin.tsx';
import Authentificated from './layouts/Authentificated/Authentificated.tsx';
import { NAV } from './layouts/AdminLayout/RouterAdmin.ts';

const App: React.FC = () => {

  return (
    <>
      <Routes>
        <Route 
          path='/home'
          Component={Home}
        />

        <Route 
          path='/'
          Component={Home}
        />

        <Route 
          path='/planning'
          Component={Planning}
        />

        <Route 
          path='/articles'
          Component={Articles}
        />
        
        <Route 
          path='/tournament'
          Component={Tournois}
        />

        <Route 
          path='/tournament/:uuid'
          Component={TournamentDescription}
        />


        <Route 
          path='/login'
          Component={Signin}
        />


        <Route path='/' element={<Authentificated />}>

          <Route 
            path='/profil'
            Component={Profil}
          />

          <Route 
            path='/completed-profil'
            Component={CompletedProfil}
          />

          <Route 
            path='/tournament/:uuid/inscription'
            Component={TournamentInscription}
          />
        </Route>
        
        {/* Gestion des routes cotées Administration, Voir le fichier RouterAdmin.ts pour les chemins et les noms des items */}
        <Route path='/admin' element={<RoleAdmin />}>
              {
                NAV.map((item, index) => (
                  <Route
                    key={index}
                    path={item.path}
                    Component={item.component}
                  />
                ))
              }
          </Route>
      </Routes>
    </>
  )
}

export default App
