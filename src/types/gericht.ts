export interface Gericht {
  // id vergibt die Datenbank (M4). Darum ist sie beim Anlegen noch nicht da.
  id: number
  name: string
  kcal: number
}

// Das schickt das Formular per POST: ein Gericht ohne id
export type NeuesGericht = Omit<Gericht, 'id'>
