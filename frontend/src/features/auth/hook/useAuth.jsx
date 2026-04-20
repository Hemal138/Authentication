import { useContext } from "react";
import Register from "../components/Register";
import { AuthContext } from "../store/Auth.context";

import { getmeApi, loginApi, logoutApi, registerApi } from "../services/auth.api";
export const useAuth = () => {
  const { error, setError, user, setUser, loading, setLoading } =
    useContext(AuthContext);

  const register = async ({ username, email, password }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await registerApi(username, email, password);
      setUser(response);
    } catch (err) {
      setError(err);
    }
  };

  const login = async ({ emailOrusername, password }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await loginApi(emailOrusername, password);

      setUser(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      setError(err);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const getme = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getmeApi();
      setUser(response);
      // console.log("response",response.data.user);

      return { success: true, data: response.data };
    } catch (err) {
      setError(err);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await logoutApi();
      setUser(response);
      // console.log("response",response);

      return { success: true};
    } catch (err) {
      setError(err);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return { register, login, logout, getme, error, loading, user };
};
