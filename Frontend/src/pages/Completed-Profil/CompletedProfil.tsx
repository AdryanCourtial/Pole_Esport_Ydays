import React, { useEffect, useState } from "react";
import "./CompletedProfil.css";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import { Sector } from "../../interfaces/sectors";
import { FetchSectors } from "../../api/sectors";
import { FetchAuthentification } from "../../api/authentification";
import { useNavigate } from "react-router-dom";
import { TextInput } from "../../components/common/Input/TextInput/TextInput";
import { CTA } from "../../components/common/Input/Cta/Cta";

const CompletedProfil: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    FetchSectors.getSectors().then((value) => {
      setSectors(value);
    });
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    sector_id: "",
  });

  const [sectors, setSectors] = useState<Sector[]>([]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    FetchAuthentification.ConfirmProfil(formData).then(() => {
      navigate("/home");
    });
  };

  return (
    <MainLayout>
      <div className="profile-form">
        <form id="profile-form">

          <label htmlFor="firstName">Prénom :</label>
          
          <TextInput
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <br />

          <label htmlFor="lastName">Nom :</label>
          <TextInput
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <br />

          <label htmlFor="email">Adresse mail :</label>
          <TextInput
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <br />

          <label htmlFor="sector" className="form-label">
            Secteur :
          </label>
          <br />
          <select
            id="sector"
            name="sector_id"
            value={formData.sector_id}
            onChange={handleChange}
            required    
          >
            <option value=""> Sélectionner un secteur </option>
            {sectors.map((sector, index) => (
              <option key={index} value={sector.id}>
                {sector.name}
              </option>
            ))}


          </select>
          <br />

          <CTA onClick={handleSubmit}>Soumettre</CTA>

        </form>
      </div>
    </MainLayout>
  );
};

export default CompletedProfil;
