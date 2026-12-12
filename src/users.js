let nextId = 1;

export function createUser({
  name,
  email,
  address = {},
  skills = [],
  avatar = null,
} = {}) {
  return {
    id: nextId++,
    name,
    email,
    address: {
      city: address.city ?? null,
      country: address.country ?? null,
    },
    skills: [...skills],
    avatar,
  };
}

export function formatUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

export function addSkill(user, skill) {
  return { ...user, skills: [...user.skills, skill] };
}

export function findUserByEmail(users, email) {
  return users.find((u) => u.email === email) ?? null;
}

export function filterUsersByCountry(users, country) {
  return users.filter((u) => u.address?.country === country);
}