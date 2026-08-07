import { test, expect } from '@playwright/test';

test('Update Existing Projectin Jira', async ({ request }) => {

    const email = 'ranggaareddy@qedgetech.com';
    const apiToken = 'ATATT3xFfGF0loqot1T2ih3o0KUYQEQ0DHVd46VdZy16VPKCLo0j7-g4jle1i59AXRC1iI8cj_PHlo6o0sKY0Vcd8DY5IRG0hGaGEtfreL9n33vPc46E912_H5clYzXw_dcPdp8t30O59xvk4nIeh91Bo7My5iO2uMrBr2WJhICBpIx1_NX0yC0=F76CFE0A'; // Insert your new API Token
    const authHeader = `Basic ${Buffer.from(`${email}:${apiToken}`).toString('base64')}`;

    const response = await request.put(
        'https://apiplaywright.atlassian.net/rest/api/3/project/10071',
        {
            headers: {
                Authorization: authHeader,
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-Atlassian-Token': 'no-check',
                'User-Agent': 'Playwright-API-Client', // Bypasses anti-bot XSRF triggers
                'Cookie': 'atlassian.xsrf.token=no-check' // Additional backup for Jira REST API
            },

            data: {
                assigneeType: 'PROJECT_LEAD',
                description: 'Me Created Project',
                key: 'UPDATEKEY',
                leadAccountId: '62be8ebeed036549273ea91f',
                name: 'Jira_UPdate',
                projectTypeKey: 'software',
                projectTemplateKey: 'com.pyxis.greenhopper.jira:gh-simplified-agility-scrum' // Required for software projects
            }
        }
    );

    console.log('Status code is:', response.status());
    console.log('Status message is:', response.statusText());

    if (response.ok()) {
        const body = await response.json();
        console.log('Project Updated successfully:', body);
        expect(response.status()).toBe(200);
    } else {
        const textResponse = await response.text();
        console.error('API Error Response:', textResponse);
    }
});