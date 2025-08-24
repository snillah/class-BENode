import express from "express";
import { Task } from "../model/task.model.js";
import { Middleware } from "../../middleware.js";

const taskRoute = express.Router();
let usingLet = [
  {
    id: 1,
    createdTime: 1736528318,
    text: "admin",
    completed: "true",
  },
  {
    id: 2,
    createdTime: 1736528258,
    text: "text 2",
    completed: "false",
  },
  {
    id: 5,
    createdTime: 1736528139,
    text: "text 4",
    completed: "true",
  },
];
const usingConst = [
  {
    id: 3,
    createdTime: 1736528199,
    text: "text 3",
    completed: "true",
  },
  {
    id: 4,
    createdTime: 1736528139,
    text: "text 4",
    completed: "true",
  },
];

const data = [...usingLet, ...usingConst];
const objectData = {
  name: "user1",
  desc: "user is working goodforming to develop the various sollution",
  listData: usingConst,
};
taskRoute.get("/", Middleware.Authorization, async (req, res) => {
  //   try {
  //     if (data.length > 0) {
  //       let filterData = data.filter(
  //         (data) => data.completed === "true" || (true && data.id !== 1)
  //       );
  //       console.log(filterData);
  //       res
  //         .json({
  //           message: "succesfully Getting List of data",
  //           data: filterData,
  //           source: objectData,
  //         })
  //         .status(200);
  //     } else {
  //       res.status(404).json({ messagge: `No data found` });
  //     }
  //   } catch (err) {
  //     console.log("get List", err);
  //     return res.status(500).json({ error: "Internal server error" });
  //   }
  try {
    const taskList = await Task.find();
    // if (taskList.length <= 0) {
    //   return res.status(404).json({ error: "No data found" });
    // }
    return res.status(200).json({ data: taskList });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// getBy Id
taskRoute.get("/:id", Middleware.Authorization, (req, res) => {
  try {
    if (parseInt(req.params.id)) {
      const filterData = data.filter((data) => data.id === +req.params.id);

      if (filterData.length > 0) {
        return res.status(200).json({ status: "Ok", data: filterData });
      } else {
        return res.status(404).json({ error: "No Data Found" });
      }
    } else {
      res.status(400).json({ error: "Invalid Request" });
    }
  } catch (err) {
    console.log("getByid", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

//add

taskRoute.post("/add", (req, res) => {
  try {
    // validation check
    if (req.body.text !== "") {
      let checkData = data.some((data) => data.text === req.body.text);
      // Duplicate data check
      if (!checkData) {
        const createData = {
          id: data.length + 1,
          createdTime: Date.now(),
          ...req.body,
        };
        let oldLength = data.length;
        data?.push(createData);
        let checkCount = data.length - oldLength === 1 ? true : false;
        return res
          .status(200)
          .json({ data: checkCount && "Successfully Added" });
      } else {
        return res.status(409).json({ message: "Duplicate data" });
      }
    }
    return res.status(400).json({ error: "Bad Request" });
  } catch (err) {
    console.log("Not Creating", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Edit

taskRoute.put("/edit/:id", Middleware.Authorization, (req, res) => {
  try {
    console.log("data", req?.params?.id, req?.body);
    if (!parseInt(req?.params?.id) && !req?.body) {
      return res.status(400).json({ error: "Bad Request" });
    }
    let checkdata = data.find((data) => data.id === +req.params.id);
    console.log("check", checkdata);
    if (checkdata) {
      let index = data.indexOf(checkdata);

      data[index.id] = {
        ...index,
        ...req?.body,
        updateDate: Date.now(),
      };
      console.log("body", data[index.id]);
      return res.status(200).json({ index: index });
    }
  } catch (err) {
    console.log("Edit request error", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});
// delete

taskRoute.delete("/delete/:id", Middleware.Authorization, (req, res) => {
  try {
    console.log("req", parseInt(req?.params?.id));
    if (!parseInt(req?.params?.id)) {
      return res.status(400).json({ error: "Bad Request" });
    }
    console.log("req", parseInt(req?.params?.id));
    if (data.length === 0) {
      return res.status(400).json({ error: "Invalid Request " });
    }
    console.log("req", parseInt(req?.params?.id));
    const checkData = data.find((value) => value?.id === +req.params?.id);
    if (checkData) {
      let index = data.indexOf(checkData);
      delete data[index];
      const statusData = data.some((value) => value?.id === req?.params?.id);
      console.log("req", parseInt(req?.params?.id));
      if (!statusData) {
        return res.status(200).json({ message: " Successfully Deleted" });
      }
    } else {
      return res.status(400).json({ error: "data not found" });
    }
  } catch (err) {
    console.log("Error on delete", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export const TaskRouter = taskRoute;
