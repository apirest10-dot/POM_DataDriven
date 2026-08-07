# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Post.spec.ts >> Create Jira Project
- Location: tests\Post.spec.ts:3:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 403
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Create Jira Project', async ({ request }) => {
  4  | 
  5  |     const response = await request.post(
  6  |         'https://apiplaywright.atlassian.net/rest/api/3/project',
  7  |         {
  8  |             headers: {
  9  |                 Authorization: `Basic ${Buffer.from(
  10 |                     'ranggaareddy@qedgetech.com:ATATT3xFfGF0z8YAyKsSoj34AilwsjqzzSVpiqlljW4m8elwxnHE_IpmbD2tja84AiWl4J72kkMZiVIYBsFF2Eb5EcdfP7x07nu3eRos4mxSQxLB3kOlcPb93B7twsc0ycwfJy4bY8xiO6uhKa0o7JkNJMYHx7_bLrgLpa-M9Zu4twu1Qf19k0o=39091C4B'
  11 |                 ).toString('base64')}`,
  12 |                 Accept: 'application/json'
  13 |             },
  14 | 
  15 |             data: {
  16 |                 "assigneeType": "PROJECT_LEAD",
  17 |                 "description": "Cloud migration initiative",
  18 |                    "key": "MRNG0009",
  19 |                  "leadAccountId": "62be8ebeed036549273ea91f",
  20 |                     "name": "MrngBatch",
  21 |                  "projectTypeKey": "software",
  22 |             }
  23 |         }
  24 |     );
  25 | 
> 26 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  27 |     console.log('Status code is:'+response.status())
  28 |     console.log('Status message is:'+response.statusText())
  29 | 
  30 |     const body = await response.json();
  31 | 
  32 |     console.log(body);
  33 | });
  34 | 
```