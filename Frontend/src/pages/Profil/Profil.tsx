import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import { UserInfo } from "../../interfaces/users";
import { FetchUser } from "../../api/user";
import { useAuth } from "../../hooks/useAuth";
import './Profil.css'
import { CTA } from "../../components/common/Input/Cta/Cta";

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
      <div className="container-profil">
          <h1>
            {userInfo?.firstName} {userInfo?.lastName}
          </h1>

        <div>
          <CTA onClick={logout}> Déconnexion </CTA>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profil;
