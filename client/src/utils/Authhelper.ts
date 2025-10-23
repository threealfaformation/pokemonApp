export const saveUserData = (token: string, user: { _id: string; username: string; role: string }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("username", user.username);
  localStorage.setItem("userId", user._id);
    localStorage.setItem("role", user.role);

  if (user.role) {
    localStorage.setItem("role", user.role);
  }
};
