import React, { useState } from "react";

export default function PetAdoptionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    petPreference: "",
    additionalInfo: ""
  });

  function handleSubmit(e) {
    e.preventDefault(); 
    console.log("Form submitted:", formData);

    setFormData({
      name: "",
      email: "",
      phoneNumber: "",
      petPreference: "",
      additionalInfo: ""      
    });
  }
    
  function handleInputChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div>
      <h2>Pet Adoption Form 🐾</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name:</label>
        <input 
          type="text" 
          id="name"
          name="name" 
          value={formData.name} 
          onChange={handleInputChange}
          placeholder="Tiantian"
          required
        />
        <br />
        <br />

        <label htmlFor="email">Your Email:</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          value={formData.email} 
          onChange={handleInputChange} 
          placeholder="tkensopa@gmail.com"
          required
        />
        <br />
        <br />

        <label htmlFor="phoneNumber">Phone Number:</label>
        <input 
          type="tel" 
          id="number" 
          name="phoneNumber" 
          value={formData.phoneNumber} 
          onChange={handleInputChange} 
          placeholder="061-85XX-XXX"
          required
        />
        <br />
        <br />

        <label>Preferred Pet:</label>
        <br />
        <input
          type="radio"
          id="dog"
          name="petPreference"
          value="dog"
          checked={formData.petPreference === "dog"}
          onChange={handleInputChange}
        />
        <label htmlFor="dog">Dog</label>
        <br />
        <input
          type="radio"
          id="cat"
          name="petPreference"
          value="cat"
          checked={formData.petPreference === "cat"}
          onChange={handleInputChange}
        />
        <label htmlFor="cat">Cat</label>
        <br />
        <input
          type="radio"
          id="other"
          name="petPreference"
          value="other"
          checked={formData.petPreference === "other"}
          onChange={handleInputChange}
        />
        <label htmlFor="other">Other</label>
        <br />
        <br />

        <label htmlFor="additionalInfo">Additional Information:</label>
        <input 
          type="text"
          id="additionalInfo"
          name="additionalInfo" 
          value={formData.additionalInfo}
          onChange={handleInputChange}
          placeholder="I wanna be rich 5555"
        />
        <br />
        <br />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}