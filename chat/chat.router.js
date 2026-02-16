const router = require("express").Router();
const { getAllgroups ,getChat,saveMessage }=require('./chat.controller')

router.get('/:id',getAllgroups)
router.get('/getchat/:group_id',getChat)
router.post('/save',saveMessage)













module.exports = router;
