# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: GetSpecific.spec.ts >> Get Jira Projects
- Location: tests\GetSpecific.spec.ts:3:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Get Jira Projects', async ({ request }) => {
  4  | 
  5  |     const response = await request.get(
  6  |         'https://apiplaywright.atlassian.net//rest/api/3/project/10002',
  7  |         {
  8  |             headers: {
  9  |                 Authorization: `Basic ${Buffer.from(
  10 |                     'ranggaareddy@qedgetech.com:ATATT3xFfGF0z8YAyKsSoj34AilwsjqzzSVpiqlljW4m8elwxnHE_IpmbD2tja84AiWl4J72kkMZiVIYBsFF2Eb5EcdfP7x07nu3eRos4mxSQxLB3kOlcPb93B7twsc0ycwfJy4bY8xiO6uhKa0o7JkNJMYHx7_bLrgLpa-M9Zu4twu1Qf19k0o=39091C4B'
  11 |                 ).toString('base64')}`,
  12 |                 Accept: 'application/json'
  13 |             }
  14 |         }
  15 |     );
  16 | 
> 17 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  18 |     expect(response.statusText()).toBe('OK')
  19 |     console.log('Status Code is::'+response.status())
  20 |     console.log('Status Message is::'+response.statusText())
  21 | 
  22 |     const body = await response.json();
  23 | 
  24 |     console.log('Total Projects:', body.total);
  25 |     console.log(body);
  26 | });
  27 | 
```