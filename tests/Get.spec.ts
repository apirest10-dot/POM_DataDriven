import { test, expect } from '@playwright/test';

test('Get Jira Projects', async ({ request }) => {

    const response = await request.get(
        'https://apiplaywright.atlassian.net/rest/api/3/project/search?startAt=0&maxResults=5',
        {
            headers: {
                Authorization: `Basic ${Buffer.from(
                    'ranggaareddy@qedgetech.com:ATATT3xFfGF0loqot1T2ih3o0KUYQEQ0DHVd46VdZy16VPKCLo0j7-g4jle1i59AXRC1iI8cj_PHlo6o0sKY0Vcd8DY5IRG0hGaGEtfreL9n33vPc46E912_H5clYzXw_dcPdp8t30O59xvk4nIeh91Bo7My5iO2uMrBr2WJhICBpIx1_NX0yC0=F76CFE0A'
                ).toString('base64')}`,
                Accept: 'application/json'
            }
        }
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK')
    console.log('Status Code is::'+response.status())
    console.log('Status Message is::'+response.statusText())

    const body = await response.json();

    console.log('Total Projects:', body.total);
    console.log(body);
});
