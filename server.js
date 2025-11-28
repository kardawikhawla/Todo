const express = require("express");
//import expressn from express
const connectDB = require("./config/connectDB");
const Todo = require("./models/Todo");
//import express from connectDB
require("dotenv").config({ path: "./config/.env" });

const app = express();
//asign express methods into a variable called app
app.use(express.json());

const PORT = process.env.PORT || 7000;
//bring the port from .env file
connectDB();
//---------------------------------connectDB-----------------------------
//CRUD
app.post("/addTodo", async (req, res) => {
  const { action, isDone } = req.body;
  try {
    const newTodo = new Todo({
      action,
      isDone,
    });
    await newTodo.save();
    res.send(newTodo);
  } catch (error) {
    console.log(error);
  }
});
//-----------------------------------------
app.get("/getTodo", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.send(todos);
  } catch (error) {
    console.log(error);
  }
});
//--------------------------------------

app.put("/updateTodo/:_id", async (req, res) => {
  try {
    const editedTodo = await Todo.findByIdAndUpdate(
      req.params._id,
      {
        ...req.body,
      },
      { new: true }
    );
    res.send(editedTodo);
  } catch (error) {
    console.log(error);
  }
});
//-----------------------------------------
app.delete("/deleteTodo/:_id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params._id);
    res.send("Todo deleted");
  } catch (error) {
    console.log(error);
  }
});
//-----------------------------------------
app.listen(PORT, (err) => {
  err ? console.log(err) : console.log(`server is running on port ${PORT}`);
});

//create server with express methode (listen)
