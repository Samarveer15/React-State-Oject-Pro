import React, { useState } from "react";

function ObjectStateComponent() {
  const [person, setPerson] = useState({
    name: "John",
    age: 25,
    isStudent: true,
  });

  const updatePerson = () => {
    if (person.age > 18) {
      setPerson((prev) => ({
        ...prev,
        isStudent: false,
      }));
    }
  };

  return (
    <div>
      <h2>{person.name}</h2>
      <p>Age: {person.age}</p>
      <p>Student: {person.isStudent ? "Yes" : "No"}</p>
      <button onClick={updatePerson}>Update Person</button>
    </div>
  );
}

export default ObjectStateComponent;