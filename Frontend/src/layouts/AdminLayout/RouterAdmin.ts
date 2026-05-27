import AddArticle from "../../pages/Admin/AddArticle/AddArticle"
import AddTournament from "../../pages/Admin/AddTournament/AddTournament"
import Home from "../../pages/Admin/Home/Home"
import ModifTournament from "../../pages/Admin/ModifTournament/ModifTournament"

export interface NavItem {
    name: string,
    path: string,
    component?: React.FC
}

export enum NavItemKeys {
    HOME = 'Dashboard',
    ADD_TOURNAMENT = 'Ajouter un Tournoi',
    EDIT_TOURNAMENT = 'Modifier un Tournoi',
    ADD_ARTICLE = 'Ajouter un Article',
}

export enum NavItemPaths {
    HOME = 'home',
    ADD_TOURNAMENT = 'add-tournament',
    EDIT_TOURNAMENT = 'edit-tournament',
    ADD_ARTICLE = 'add-article',
}

export const NAV: NavItem[] = [
    { name: NavItemKeys.HOME, path: NavItemPaths.HOME, component: Home },
    { name: NavItemKeys.ADD_TOURNAMENT, path: NavItemPaths.ADD_TOURNAMENT, component: AddTournament },
    { name: NavItemKeys.EDIT_TOURNAMENT, path: NavItemPaths.EDIT_TOURNAMENT, component: ModifTournament },
    { name: NavItemKeys.ADD_ARTICLE, path: NavItemPaths.ADD_ARTICLE, component: AddArticle },
]