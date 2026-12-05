import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 50,
  duration: '2m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
};

const BASE = __ENV.BASE_URL || 'https://dev-api.20-241-151-206.nip.io';

export default function () {
  const animals = http.get(`${BASE}/v1/animals`);
  check(animals, { 'animals 200': (r) => r.status === 200 });

  const quiz = http.get(`${BASE}/v1/quiz?count=3`);
  check(quiz, { 'quiz 200': (r) => r.status === 200 });

  sleep(1);
}
