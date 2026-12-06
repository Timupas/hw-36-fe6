import { useSelector } from "react-redux";
import Contact from "./Contact";
import { selectFilteredContacts } from "../redux/selectors";

export default function ContactList() {
  const contacts = useSelector(selectFilteredContacts);

  return (
    contacts.length > 0 ? (
      <ul className="contact-list">
        {contacts.map((contact) => (
          <Contact key={contact.id} contact={contact} />
        ))}
      </ul>
    ) : (
      <p className="empty-state">
        No contacts to show just yet.
      </p>
    )
  );
}
