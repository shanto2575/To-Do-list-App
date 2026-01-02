import React from 'react'

const ToDo = (props) => {
    return (
        <div className='bg-gray-700 min-h-screen w-screen p-6 text-center flex flex-col gap-3 items-center'>
            <h2 className='bg-red-500 text-4xl text-white p-5 m-5 rounded-2xl'>To-Do-list-App</h2>
            <input type='text' value={props.task} placeholder='Enter a values'
                onChange={(e) => {
                    props.settask(e.target.value)
                }}
            className='bg-black text-white w-2/3 rounded p-4 text-2xl outline-none '
            />
            <button onClick={props.AddTask}
            className='bg-green-500 px-5 py-4 rounded text-white font-bold text-2xl active:scale-99 hover:text-pink-600 uppercase'
            >Add</button>
            <div className=' flex px-4 py-5 gap-5 flex-wrap items-center justify-center lg:justify-start'>
                {props.list.map((item,index)=>{
                    return(
                        <div className='border-2 h-60 w-50 text-center rounded-2xl text-white flex flex-col justify-between p-4'>
                            <h1>{item}</h1>
                            <button onClick={()=>{
                            props.DeletTask(index)
                        }}
                        className='bg-red-500 rounded-2xl p-1 active:scale-98 hover:bg-red-900'
                        >Delet</button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ToDo