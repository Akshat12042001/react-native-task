import Config from 'react-native-config';

const ENDPOINTS = {
  USERS: '/users',
};
const TOTAL_PAGES = 2;

export const fetchAllusers = async () => {
  const myHeaders = new Headers();
  myHeaders.append('x-api-key', Config.REQRES_API_KEY);

  const fetchPage = async page =>
    fetch(`${Config.API_BASE_URL}${ENDPOINTS.USERS}?page=${page}`, {
      headers: myHeaders,
    }).then(r => r.json());

  const results = await Promise.all(
    Array.from({length: TOTAL_PAGES}, (_, i) => fetchPage(i + 1)),
  );

  const users = results.flatMap(res => res?.data || []);
  return users;
};
