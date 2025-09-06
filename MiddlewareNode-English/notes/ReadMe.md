# Bank End Activies

### Logger
 - It Read the Request information ;
 - it doesn't modify the request.

### Json Body Parser 
 -Build the request bosy from `JSON`.

### Authentication - https://oauth.net/2/
 - Validating a token that says exists in out system

### Route Hanling
 - its Decides the endpoint that needs to be invoked.

### What is Middleware ?
 A middleware is  function in the request pipeline that :
        - Receive the request and respone.
        - can Read/Modify the request or response
        - can send the response
        - can call next() to pass control to the next step  



## Express & 
 - https://expressjs.com/

## What is Express? https://expressjs.com/en/api.html
 - A minimal framwork built on top of Node's HTTP server.
 -It gives us:
        - Routing (match requests by the HTTP method + path).
        - A middleware pipeline
        - A Middleware pipeline (ordered function that processes requests)
        - Response helpers; eg: return a response in JSON

#### Order Matters

    - when you create middleware in Express, the order in which they're registered will matter.

### Build-in-middleware
    - express.json() -parse the JSON body from the HTTP request and it populate the request.body
      - epxress.urlencoded() - parses HTML form posts
      - express.static(): serves files from a folder
