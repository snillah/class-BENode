let data = [
    {
      id: 1,
      createdTime: 1736528318,
      text: "text 1",
      completed: "true",
    },
    {
      id: 2,
      createdTime: 1736528258,
      text: "text 2",
      completed: "false",
    },
  ];

  let req = {
    params:{
        id:1,
    }
  }

  const filterdata = data.filter((data) => data.id === req.params.id)

  console.log(filterdata);
  