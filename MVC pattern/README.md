# MVC for APIs

## why we need this MVC architecture

our single-file server.js but it mixes many concerns; routing validations, error shapping, storage etc

As the feature grow, the current structure hurts readability, testing, and slows down development.

 what's the better API request Lifecycle?

 client -> router -> controller -> services -> model -> database

 Definition

 Router 
    - Map HTTP method and the path to a controller function 
    - contain zero business logic and zero database interaction
    - example : get/notes -> listnotes

Controller
    - Handles one request . validates input enough to call the services.
    - Choose the status code. Shape the final JSON
    - zero database interaction. Talk to servies or model directly
    - Example : read query params q, limit & offest for a serach function; return 200 with an array

services (not always Mandatory)
    - Hold resuable operations that requirement business logic
    - Example will define the search function that interacts with the model,applies pagination for a list of search result 
    independent of HTTP

Model
    - The Data-access layer (DAO) for a resource. In MongoDB , a mongoose model expose method like find, findByID, create etc
        - Knows how to talk to the database over a protocol TCP
        - Eg : 