const pool=require('./../database/db')
// const { getAllgroups } = require('./chat.controller')


module.exports={
    getAllgroups:async (id)=>{
        const results= await pool.query(`SELECT * FROM group_members where user_id=$1`,[id])
        return results
    },

    getChat:async (group_id)=>{
        const results=await pool.query(`SELECT * FROM messages WHERE group_id=$1 ORDER BY created_at ASC `,[group_id])
        return results
    },
    saveMessage:async (payload)=>{
        const {sender_id,group_id,message}=payload
        let results=await pool.query(`INSERT INTO messages(sender_id,group_id,message) VALUES($1,$2,$3)`,[sender_id,group_id,message] )
        return results
    }
}