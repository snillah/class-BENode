# HTTP Header , Status Code

### What are Header?
 -  metadata that url/body connot express cleanly.
 -  Request : parsing hints, client preferences, credentials,
 - Response: body format, location of new resources,Caching

 ## Request Headeers:
 -  Content-Type: How to parse the body (eg: application/json,javascript/xml).
 -  Accept: preferred response format (eg:application/json,javascript/xml)
 -  Authorization : Credentails (Bearer <token>)
 -  X-API-KEY: custom credential header
 -  X-Request-ID: correleation id for tracing.
 - User-Agent: Identify the client (Chrome/Mozilla/etc).

## Response Header:
 -  Content-Type: response body format (eg: application/json)
 -  Location: url of the newly created resource(with 201 HTTP Created)
 -   Cache-Control: setting the limits on cache
 -  X-Request-ID: Correlation id for tracing
 -   Access-Control-Allow-* (CORS) : Browser cross-origin controls `https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS`

 ## Status Codes
  - 200 OK :Success with body
  - 201 Created : created; include location and the resource body
  - 204 No Content :Success with no body (eg:delete)
  - 300 for redirect and more
  - 400 Bad Request: Malformed request(eg: invalid JSON)
  - 401 Unauthorized : missing/invaild credentials
  - 403 Forbidden : your authenicated but not allowed(no permissions).
  - 404 Not Found :Resource absent.
  - 415 Unsupported Media Type: wrong/missing Content-Type
  - 422 Unprocessable Entity : Well-formed JSON but faild validation
                                Post /user eg: it require name,age,email
                                {
                                    "name" :"test",
                                    "age"  : 25
                                }This is missing "email" field
 - 429 Too Many Requests: Rate Limit Exceeded
 - 500 Internal Server Error :unhandled server error (stacktree)