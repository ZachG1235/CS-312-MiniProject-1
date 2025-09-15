import express from "express";
import bodyParser from "body-parser";
import methodOverride from "method-override";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static("public"));

let storedData = new Map();
let id_index = 0;

app.get("/", (req, res) => {
    res.render("index.ejs", {data : storedData, max_id : id_index})
});
 
app.post("/submit", (req, res) => {
    let post = req.body;
    let now = new Date();
    //console.log(post)
    storedData.set(id_index, {
        "name": post['creatorname'], 
        "title": post['blogtitle'], 
        "desc": post['blogcontent'], 
        "time": now,
        "editted": false
    })
    id_index = id_index + 1;
    console.log(storedData)
    res.redirect("/")
});

app.delete("/delete/:id", (req, res) => {
    const item_id = Number(req.params.id);
    console.log(`Removing item at index ${item_id}...`);
    storedData.delete(item_id);
    console.log(`Item Removed.`);
    res.redirect("/")
})

app.get("/edit/:id", (req, res) => {
    const item_id = Number(req.params.id);
    res.render("edit.ejs", {data : storedData.get(item_id), id : item_id})
})

app.put("/update/:id", (req, res) => {
    const item_id = Number(req.params.id);
    let updated_post = req.body;
    let now = new Date();
    //console.log(post);
    storedData.set(item_id, {
        "name": updated_post['creatorname'], 
        "title": updated_post['blogtitle'], 
        "desc": updated_post['blogcontent'], 
        "time": now,
        "editted": true
    })
    res.redirect("/");
})

app.post("/return-home", (req, res) => {
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});