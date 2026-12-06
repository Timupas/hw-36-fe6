import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../redux/contactsOps";

export default function ContactForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const result = await dispatch(
      addContact({ name: name.trim(), number: phone.trim() })
    );

    if (addContact.fulfilled.match(result)) {
      setName("");
      setPhone("");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Name</span>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
      </label>
      <label className="field">
        <span>Phone number</span>
        <input
          type="tel"
          placeholder="Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          required
        />
      </label>
      <button className="add-button" type="submit">
        Add contact
      </button>
    </form>
  );
}
