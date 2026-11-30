import { Jeux } from './jeux';
import { User } from './User';

export interface Reservation {
  id: String;
  user: User;
  jeux: Jeux;
  reservation: Reservation;
  dateDebut: String;
  dateFini: String;
}
