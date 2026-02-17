import { Router } from "express";
const router = Router();

import employees from "../db/employees.js";
import { addEmployee } from "../db/employees.js";

router.get("/", (req, res) => {
  res.send(employees);
});

router.post("/", (req, res) => {
  if (!req.body || !req.body.name) return res.status(400).send("Bad request");
  const name = req.body.name;
  addEmployee(name);
  res.status(201).send(name);
});

router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

export default router;
