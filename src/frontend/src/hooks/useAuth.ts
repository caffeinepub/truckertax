import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const { identity, loginStatus, login, clear, isInitializing } =
    useInternetIdentity();

  const isAuthenticated = loginStatus === "success";
  const isLoading = isInitializing;

  return {
    identity,
    loginStatus,
    isAuthenticated,
    isLoading,
    login,
    logout: clear,
  };
}
