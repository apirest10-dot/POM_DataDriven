# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DELETE.spec.ts >> Delete Existing Project in Jira
- Location: tests\DELETE.spec.ts:3:5

# Error details

```
SyntaxError: Unexpected end of JSON input
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Delete Existing Project in Jira', async ({ request }) => {
  4  | 
  5  |     const email = 'ranggaareddy@qedgetech.com';
  6  |     const apiToken = 'ATATT3xFfGF0loqot1T2ih3o0KUYQEQ0DHVd46VdZy16VPKCLo0j7-g4jle1i59AXRC1iI8cj_PHlo6o0sKY0Vcd8DY5IRG0hGaGEtfreL9n33vPc46E912_H5clYzXw_dcPdp8t30O59xvk4nIeh91Bo7My5iO2uMrBr2WJhICBpIx1_NX0yC0=F76CFE0A'; // Insert your new API Token
  7  |     const authHeader = `Basic ${Buffer.from(`${email}:${apiToken}`).toString('base64')}`;
  8  | 
  9  |     const response = await request.delete(
  10 |         'https://apiplaywright.atlassian.net/rest/api/3/project/10071',
  11 |         {
  12 |             headers: {
  13 |                 Authorization: authHeader,
  14 |                 Accept: 'application/json',
  15 |                 'Content-Type': 'application/json',
  16 |                 'X-Atlassian-Token': 'no-check',
  17 |                 'User-Agent': 'Playwright-API-Client', // Bypasses anti-bot XSRF triggers
  18 |                 'Cookie': 'atlassian.xsrf.token=no-check' // Additional backup for Jira REST API
  19 |             },
  20 | 
  21 |              }
  22 |     );
  23 | 
  24 |     console.log('Status code is:', response.status());
  25 |     console.log('Status message is:', response.statusText());
  26 | 
  27 |     if (response.ok()) {
> 28 |         const body = await response.json();
     |                      ^ SyntaxError: Unexpected end of JSON input
  29 |         console.log('Project Deleted successfully:', body);
  30 |         expect(response.status()).toBe(204);
  31 |     } else {
  32 |         const textResponse = await response.text();
  33 |         console.error('API Error Response:', textResponse);
  34 |     }
  35 | });
```