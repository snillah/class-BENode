
export const TaskController = {
    getAll:(req,res,next)=>{
        try {
            if (data.length > 0) {
              let filterData = data.filter(
                (data) => data.completed === "true" || (true && data.id !== 1)
              );
              console.log(filterData);
              res
                .json({
                  message: "succesfully Getting List of data",
                  data: filterData,
                  source: objectData,
                })
                .status(200);
            } else {
              res.status(404).json({ messagge: `No data found` });
            }
          } catch (err) {
            console.log("get List", err);
            return res.status(500).json({ error: "Internal server error" });
          }
    }
} 