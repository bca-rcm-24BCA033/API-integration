import { useState, useEffect } from "react";
import "./UserCards.css";

function UserCards() {

  const [users, setUsers] =
    useState([]);

  useEffect(() => {

    fetch(
      "https://jsonplaceholder.typicode.com/users"
    )

      .then((response) =>
        response.json()
      )

      .then((data) =>
        setUsers(data)
      )

      .catch((error) =>
        console.log(error)
      );

  }, []);

  return (

    <div className="user-container">

      <h1>
        User Data
      </h1>

      <div className="cards">

        {users.map((user) => (

          <div
            key={user.id}
            className="card"
          >

            <h2>
              {user.name}
            </h2>

            <p>
              Email:
              {user.email}
            </p>

            <p>
              Phone:
              {user.phone}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default UserCards;