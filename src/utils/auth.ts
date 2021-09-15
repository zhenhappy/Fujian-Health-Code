const userList = [
  { mobile: 'admin', password: '123456' },
  { mobile: '18959294083', password: '12121212' },
];

export const isAuthenticated = () => {
  try {
    const { mobile, password } = JSON.parse(window.atob(window.localStorage.getItem('token') || ''));
    if (userList.find((u) => u.mobile === mobile && u.password === password)) return true;
  } catch (e) {
    return false;
  }
};

export const login = (mobile: string, password: string) => {
  if (userList.find((u) => u.mobile === mobile && u.password === password)) {
    window.localStorage.setItem('token', btoa(`${JSON.stringify({ mobile, password })}`));
    return true;
  } else {
    return false;
  }
};
