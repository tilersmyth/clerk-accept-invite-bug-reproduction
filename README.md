## Clerk accept invite reproduction

### The issue
When a user with an active session accepts an org invite `signIn.create` throws a "You're already signed in." error. Per the documentation and my communication with Clerk support this should not happen; the user should be added to the org. 

### Required setup

#### Clerk
Create a Clerk account, enable organizations with memberships required (the default setting).

#### Repo
1. `cp example.env .env`
2. Update the `.env` file with Clerk credentials from the newly created account. 
3. `npm install`

### Steps to reproduce
1. Spin up environment: `npm run dev`
2. Open browser, navigate to `http://localhost:3000/`
3. Create a user ("user A") account and an organization
4. Open a new browser window in Incognito mode, navigate to `http://localhost:3000/`
5. In the Icognito browser, create a user ("user B") account and an organization
*At this point you have 2 broswer windows open with 2 different user sessions*
6. From the window where "user A" is signed in, invite "user B" by email
7. Go the email inbox for "user B", in the Clerk invite email click "Accept Invitation"
8. Open the browser console and you'll see the "You're already signed in." error

