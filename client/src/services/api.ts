import type { signup, reponse, signin } from "../Types";
import axios from "axios";
const APIurl = "http://localhost:3000/api";

class Apiprovider {
  async signup(data: signup) {
    try {
      await axios.post(`${APIurl}/user/register`, data);
      return this.signin(data);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async signin(data: signin): Promise<reponse> {
    try {
      const respnse = await axios.post(`${APIurl}/user/login`, data);
      const user = respnse.data.user;
      console.log(user, "user");

      return {
        token: respnse.data.token,
        user: {
          _id: user._id,
          username: user.username,
          role: user.role,
        },
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}

export const instanceapiprovide = new Apiprovider();
