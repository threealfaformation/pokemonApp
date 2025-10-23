export interface Pokemon {
  name: string;
  imageUrl: string;
  level: number;
  types: string[];
  _id: string;
    trainers: Pokemon[];
  zones: Trainer[];
}
export interface Trainer {
  _id: string;
  name: string;
  level: number;
  pokemons: Pokemon[];
  zones: Trainer[];
}

export interface Zone {
  _id: string;
  name: string;
  description: string;
  pokemons: Pokemon[];
  trainers: Trainer[];
}

export interface signup {
  username: string;
  password: string;
}
export interface signin {
  username: string;
  password: string;
}

export interface User {
  _id: string;
  username: string;
  role : string
}

export interface reponse {
  user: User;
  token: string;
}