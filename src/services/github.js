const BASE_URL = 'https://api.github.com';

export async function getUser(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`);
  const data = await response.json();
  return data;
}

export async function getRepos(username) {
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=stars&per_page=6`
  );
  const data = await response.json();
  return data;
}
