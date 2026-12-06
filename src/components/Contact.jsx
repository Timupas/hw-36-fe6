import { useDispatch } from "react-redux";
import { deleteContact } from "../redux/contactsOps";

export default function Contact({ contact }) {
  const dispatch = useDispatch();

  return (
    <li className="contact-item">
      <span className="contact-details">
        <span className="contact-name">{contact.name}</span>
        <span className="contact-phone">{contact.phone ?? contact.number}</span>
      </span>
      <button
        className="remove-button"
        type="button"
        aria-label={`Remove ${contact.name}`}
        onClick={() => dispatch(deleteContact(contact.id))}
      >
        Remove
      </button>
    </li>
  );
}
