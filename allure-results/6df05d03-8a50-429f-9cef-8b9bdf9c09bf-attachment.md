# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Post.spec.ts >> Create Jira Project
- Location: tests\Post.spec.ts:3:5

# Error details

```
SyntaxError: Unexpected token 'X', "XSRF check failed" is not valid JSON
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
  12 |                 Accept: 'application/json',
  13 |                 'Content-Type': 'application/json',
  14 |             },
  15 | 
  16 |             data: {
  17 |                "key": "MRNG0009",
  18 |                "name": "MrngBatch",
  19 |                "projectTypeKey": "software",
  20 |                "projectTemplateKey": "com.pyxis.greenhopper.jira:gh-simplified-scrum-classic",
  21 |                "leadAccountId": "62be8ebeed036549273ea91f",
  22 |                "description": "Cloud migration initiative",
  23 |                "assigneeType": "PROJECT_LEAD"
  24 |             }
  25 |         }
  26 |     );
  27 | 
  28 |     //expect(response.status()).toBe(201);
  29 |     console.log('Status code is:'+response.status())
  30 |     console.log('Status message is:'+response.statusText())
  31 | 
> 32 |     const body = await response.json();
     |                  ^ SyntaxError: Unexpected token 'X', "XSRF check failed" is not valid JSON
  33 | 
  34 |     console.log(body);
  35 | });
  36 | 
```