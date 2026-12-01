import { Jeux } from './jeux';
import { User } from './User';

export interface Reservation {
  id: Number;
  user: User;
  jeux: Jeux;
  reservation: Reservation;
  dateDebut: String;
  dateFini: String;
}
