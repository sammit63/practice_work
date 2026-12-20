        USER
            |
            v
     Login Page / Postman
            |
            v
       POST /login
            |
            v
   Passport Local Strategy
            |
            v
     Find user in database
            |
            v
     Check password
            |
       +----+----+
       |         |
    Invalid    Valid
       |         |
       v         v
  Login Failed  done(null, user)
       |         |
       v         v
  401 / Login  serializeUser()
                |
                v
          Store user ID
                |
                v
       Create Session
                |
                v
      Set-Cookie: connect.sid
                |
                v
      Redirect to /dashboard
                |
                v
       Browser / Postman
        sends session cookie
                |
                v
       express-session
        retrieves session
                |
                v
       deserializeUser()
                |
                v
       req.isAuthenticated()
                |
          +-----+-----+
          |           |
         YES          NO
          |           |
          v           v
     Dashboard      401 Error
     Welcome User




revise this is important