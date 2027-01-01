import { createContext, useContext } from 'react';

// Opens the message window; an opening sentence can be passed along.
export const ContactContext = createContext(() => {});
export const useContact = () => useContext(ContactContext);
