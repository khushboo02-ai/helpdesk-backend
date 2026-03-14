const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let issues = [];

// POST - Customer submits issue
app.post("/submit-issue", (req, res) => {
    const { name, email, phone, category, issue } = req.body;

    if (!name || !email || !issue) {
        return res.status(400).json({ message: "Name, Email and Issue are required." });
    }

    const newIssue = {
        id: issues.length + 1,
        name,
        email,
        phone: phone || "N/A",
        category: category || "General",
        issue,
        status: "Open",
        date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    };

    issues.push(newIssue);
    console.log("New Issue Received:", newIssue);

    res.json({ message: "Issue submitted successfully!", data: newIssue });
});

// GET - Admin views all issues
app.get("/issues", (req, res) => {
    res.json(issues);
});

// PATCH - Admin updates issue status
app.patch("/issues/:id/status", (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const issue = issues.find(i => i.id === id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    issue.status = status;
    res.json({ message: "Status updated", data: issue });
});

// DELETE - Admin deletes an issue
app.delete("/issues/:id", (req, res) => {
    const id = parseInt(req.params.id);
    issues = issues.filter(i => i.id !== id);
    res.json({ message: "Issue deleted" });
});

app.listen(PORT, () => {
    console.log(`\n✅ Backend server running on http://localhost:${PORT}`);
    console.log(`   Submit Issue API : POST http://localhost:${PORT}/submit-issue`);
    console.log(`   View Issues API  : GET  http://localhost:${PORT}/issues\n`);
});
