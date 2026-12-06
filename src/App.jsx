import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ContactForm from "./components/ContactForm";
import SearchBox from "./components/SearchBox";
import ContactList from "./components/ContactList";
import { fetchContacts } from "./redux/contactsOps";
import { selectIsLoading, selectError } from "./redux/selectors";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <main className="page-shell">
      <section className="phonebook box" aria-label="Phonebook">
        <h1 id="page-title">Phonebook</h1>

        <section className="form-section" aria-labelledby="add-title">
          <ContactForm />
        </section>

        <section className="contacts-section" aria-labelledby="contacts-title">
          <h2 id="contacts-title">Contacts</h2>
          <SearchBox />
          {isLoading && !error && (
            <p className="loading" role="status">
              Finding your people...
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              Something went wrong: {error}
            </p>
          )}
          <ContactList />
        </section>
      </section>
    </main>
  );
}