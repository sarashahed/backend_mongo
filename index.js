const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5050;
app.use(cors());
app.use(express.json());


//mongoose connection
mongoose
  .connect("mongodb://127.0.0.1:27017/contact_form")
  .then(() => console.log("Connected to MongoDB"))
  .catch(() => console.log("MongoDB Not connected!", err.message));

const messagesSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

const Message = mongoose.model("Message", messagesSchema);

app.post("/submit", async (req, res) => {

  try {
    const { name, email, message } = req.body;
    
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    res.status(201).json({
         message: "Message saved successfully!"
         });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
        message: "Failed to save message"
     });
  }
});


app.get("/getmessage", async (req, res) => {

  try {

    const result = await Message.find();
    res.status(200).json({ 
        message: "Fetched successfully", result 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
         message: "Failed to fetch messages" 
        });
  }
});


app.put("/updatemessage/:id", async (req, res) => {

  try {
    const { id } = req.params;
    const { name, email, message } = req.body;

    await Message.findByIdAndUpdate(id, { name, email, message });
    res.status(200).json({ message: 
        "Message updated successfully!"
     });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
        message: "Failed to update message"
     });
  }
});

app.delete("/deletemessage/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Message.findByIdAndDelete(id);
    res.status(200).json({ message:
         "Message deleted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message:
         "Failed to delete message" });
  }
});



app.listen(PORT, () => {
  console.log("server is running on", PORT);
});
