# Electrical Shop

## Setup
1. Create a free project at supabase.com and run `schema.sql` in its SQL Editor.
2. Under Authentication, add your user (email and password) and turn off new sign-ups.
3. Make that user an admin: `insert into admins select id from auth.users where email='YOU@EXAMPLE.COM';`
4. Put the project URL and **anon** key in `config.js`. Never use the service_role key.
5. Add your products in `admin.html`. The connected database starts empty.

## Deploy
Upload these files to a GitHub repository and enable Pages, or import the repository into Vercel. No build step.

## Customize
Shop name, logo, phone, address, hours and map are in `config.js`. Also edit the title and description in `index.html`.
Replace the sample prices before launch.
