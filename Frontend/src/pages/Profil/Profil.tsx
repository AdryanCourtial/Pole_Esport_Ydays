import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import { UserInfo } from "../../interfaces/users";
import { FetchUser } from "../../api/user";
import { useAuth } from "../../hooks/useAuth";

const Profil: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>();
  const { logout } = useAuth();

  useEffect(() => {
    FetchUser.getUserInfo().then((value) => {
      setUserInfo(value);
    });
  }, []);

  return (
    <MainLayout>
      <div>Page de Profil</div>
      <div>
        <h1>
          {userInfo?.firstName} {userInfo?.lastName}
        </h1>
        <button onClick={logout}> Déconnexion </button>
      </div>
    </MainLayout>
  );
};

export default Profil;
