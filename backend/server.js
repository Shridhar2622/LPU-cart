const express = require("express");
const cors = require("cors");
const vendorsRoute = require("./routes/vendor");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/vendors", vendorsRoute);

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});
