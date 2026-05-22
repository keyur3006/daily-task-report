const express = require("express");

const Task = require ("../models/Task");

const auth = require ("../middleware/authMiddleware");

const router = express.Router();


router.post("/", auth, async (req, res) => {
    const task = new Task({
        ...req.body,
        userId: req.user._id,
    })
    await task.save();
    res.json(task);
} );

router.get("/", auth, async(req,res) => {
    const tasks = await Task.find({
      
        userId: req.user.id,
    })
    res.json(tasks)
})

router.put("/:id", auth, async (req, res) => {

    try {

        const update = await Task.findByIdAndUpdate(
            req.params.id,

            req.body,

            {
                returnDocument: "after"
            }
        );

        res.json(update);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

router.delete("/:id",auth,async(req,res)=>{
    await Task.findByIdAndDelete(req.params.id)
    res.json({message:"user deleted"})
})

module.exports = router;






