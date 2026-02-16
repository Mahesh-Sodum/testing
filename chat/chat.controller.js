const { getAllgroups, getChat , saveMessage} = require("./chat.service");

module.exports = {
  getAllgroups: async (req, res) => {
    try {
      const id = req.params.id;
      const result = await getAllgroups(id);
      res.status(200).json({ message: "success", result: result.rows });
    } catch (err) {
      res.status(500).send(err.message);
    }
  },
  getChat: async (req, res) => {
    try {
      const group_id = req.params.group_id;
      const result = await getChat(group_id);
      res.status(200).json({
        message: "success",
        result: result.rows,
      });
    } catch (err) {
      res.status(500).json({
        message: "failure",
        message1: err.message,
        result: [],
      });
    }
  },
saveMessage: async (req, res) => {
  console.log("Body:", req.body);

  try {
    const { sender_id, group_id, message } = req.body;

    if (!sender_id || !group_id || !message) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const payload = {
      sender_id: Number(sender_id),
      group_id: Number(group_id),
      message: message
    };

    let result=await saveMessage(payload)
    res.status(201).json({
      message: "success",
      result:result
    });

  } catch (err) {
    res.status(500).json({
      message: "fail",
      message1: err.message,
      result: []
    });
  }
},



};
