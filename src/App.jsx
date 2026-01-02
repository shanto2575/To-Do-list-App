import React, { useState } from 'react'
import ToDo from './ToDo'

const App = () => {

    const [task, settask] = useState('')
    const [list, setlist] = useState([])

    const AddTask = () => {
        if(task!==''){
            setlist([...list,task])
            settask('')
        }
    }

    const DeletTask=(index)=>{
        const newList=list.filter((_,i)=>i!==index);
        setlist(newList)
    }

    return (
        <ToDo task={task} settask={settask} list={list} setlist={setlist} AddTask={AddTask} DeletTask={DeletTask}/>
    )
}

export default App
