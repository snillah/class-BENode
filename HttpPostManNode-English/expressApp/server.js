import express from "express";
import { randomUUID } from "node:crypto";

// create the express app instance
const app = express();
const PORT = 3000;

/*
Use the built in Middleware to parse JSon
*/
app.use(express.json());

/*
Route : Get/health
-Response :
status : 200 ok
Body: {ok:true,uptime:<seconds since the process started>}

*/
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, uptime: process.uptime() });
});
const notes = [
  {
    title: "New Title",
    content: "New Content",
  },
];
app.get("/notes", (req, res) => {
  res.status(200).json(notes);
});

app.post("/notes/creates", (req, res) => {
  const body = req.body;
  res.status(200).json(body);
  // const {title,content} = req.body || {};
  // if(typeof title !== "string" || title.trim() === ""){
  //     return res.status(400).json({error:true,message:"Title is required"});
  // }
  // const note ={
  //     id:randomUUID(),
  //     title,
  //     content,
  //     createdAt:new Date().toISOString()
  // };
  // notes.push(note);
  // res.set("location",`/notes/${note.id}`)
  // return res.status.apply(201).json(note);
});



app.listen(PORT, () => {
  console.log(`Listening on the Port ${PORT}`); // https://curl.se/docs/tutorial.html
});

/**
 * Post /notes
 * create a notes
 * Expexts: a JSON body likes : {title:"first note",content:"New content"}
 */

/*
Get /notes/:id - read a single note
    - if found 200 with the note
    - If not : 400 with a message
*/
app.put("notes/:id", (req, res) => {
  const getIndex = notes.findIndex((note) => note.id === res.params.id);
  if (getIndex === -1) {
    return res.status(400).json({ error: true, message: "Note Id is Invalid" });
  }
  const { title, content } = req.body;
  if (typeof title !== "string" || typeof content !== "string") {
    return res.status(400).json({ error: true });
  }
  const update = {
    ...notes[getIndex],
    title,
    content,
  };
  notes[getIndex] = update;
  return res.status(200).json({ update });
});
//EADDRINUSE - if tthe port is alredy taken
// TODO : command to identify
