const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/movie/:id", (req, res) => {
  const id = req.params.id;

  exec(
    `cd relay/relay-compiler && cargo run --bin relay -- jump ${id}`,
    (err, stdout, stderr) => {
      if (err) {
        return res.status(500).json({ error: stderr });
      }

      res.json({
        result: stdout,
      });
    },
  );
});

app.listen(4000, () => {
  console.log("🚀 API running on http://localhost:4000");
});
