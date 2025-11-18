import React, { useState } from "react";
import pets from "./data";

export default function PetSearch() {
  const [searchAnimal, setSearchAnimal] = useState("");

  const filteredPets = pets.filter(pet =>
    pet.animal.toLowerCase().includes(searchAnimal.toLowerCase())
  );

  return (
    <div className="container py-5">
      <h2 className="mb-3">
        Search your favorite pet by animal like <b>dog, cat, bird</b>
      </h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Type an animal name..."
        value={searchAnimal}
        onChange={e => setSearchAnimal(e.target.value)}
      />

      <table className="table table-striped align-middle">
        <thead className="table-dark">
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Specialty</th>
          </tr>
        </thead>

        <tbody>
          {filteredPets.map(pet => (
            <tr key={pet.id}>
              <td>
                <img
                  src={pet.image}
                  alt={pet.name}
                  width="80"
                  height="80"
                  className="img-thumbnail"
                  style={{ objectFit: "cover" }}
                />
              </td>
              <td>{pet.name}</td>
              <td>{pet.specialty}</td>
            </tr>
          ))}

          {filteredPets.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center text-muted">
                No matching animals found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
