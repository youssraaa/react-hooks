import { useState } from "react";

export default function Formulaire() {
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");

  const handlePrenom = (e) => setPrenom(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);

  return (
    <div>
      <div>
        <label>
          Prénom&nbsp;
          <input
            type="text"
            value={prenom}
            onChange={handlePrenom}
          />
        </label>
      </div>

      <div>
        <label>
          Email&nbsp;
          <input
            type="email"
            value={email}
            onChange={handleEmail}
          />
        </label>
      </div>

      <hr />
      <p><strong>Aperçu :</strong></p>
      <p>Prénom : {prenom || "—"}</p>
      <p>Email : {email || "—"}</p>
    </div>
  );
}
