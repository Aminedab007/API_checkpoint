// src/UserList.js
import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  // ✅ state pour la liste des users
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);   // pour afficher "chargement"
  const [error, setError] = useState(null);       // pour gérer les erreurs

  // ✅ useEffect pour appeler l’API UNE SEULE FOIS au montage
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        // on sauvegarde les données dans listOfUser
        setListOfUser(response.data);
      })
      .catch((err) => {
        console.error("Erreur API :", err);
        setError("Une erreur est survenue lors du chargement des utilisateurs.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []); // [] = ne se lance qu'une seule fois

  // ✅ affichage pendant le chargement
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h2>Chargement des utilisateurs...</h2>
      </div>
    );
  }

  // ✅ affichage en cas d'erreur
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      </div>
    );
  }

  // ✅ affichage de la liste des users
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Liste des utilisateurs</h1>

      <div className="row">
        {listOfUser.map((user) => (
          <div key={user.id} className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">
                  @{user.username}
                </h6>
                <p className="card-text mb-1">
                  <strong>Email :</strong> {user.email}
                </p>
                <p className="card-text mb-1">
                  <strong>Téléphone :</strong> {user.phone}
                </p>
                <p className="card-text mb-1">
                  <strong>Site Web :</strong> {user.website}
                </p>
                <p className="card-text">
                  <strong>Ville :</strong> {user.address.city}
                </p>
              </div>
              <div className="card-footer text-center">
                <small className="text-muted">
                  Société : {user.company.name}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
