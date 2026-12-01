# Academia Notice Board
1. Save the college logo (https://www.academiacollege.edu.np/img/Logo/academiacollege_logo.png) as `public/logo.png`, then deploy. Until you do, the site falls back to the logo hosted on the college website.
2. `npm install`, then `npm run dev` (use `vercel dev` to run /api locally).
3. In Vercel > Settings > Environment Variables add the values from `.env.example`.
4. Gmail/Google Workspace: turn on 2-step verification, create an App Password, and use it as MAIL_APP_PASSWORD.
