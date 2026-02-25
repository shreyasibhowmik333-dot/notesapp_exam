import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import DeleteModal from '../components/DeleteModal'

const NotesPage = () => {

    const navigate = useNavigate()

    const [note, setNote] = useState([])
    const [text, setText] = useState("")
    const [description, setDescription] = useState("")

    const [delModal, setDelModal] = useState(false)
    const [noteId, setNoteId] = useState()

    useEffect(() => {
        const token = localStorage.getItem("accessToken")

        if (!token) {
            navigate("/")
        }
        else {
            getAll()
        }
    },[])

    const getAll = async () => {
        try {
            const accessToken = localStorage.getItem("accessToken")

            const response = await axios.get("http://localhost:8002/note/getAllNote",
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )

            setNote(response.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    const addNote = async () => {
        if (!text.trim) return

        try {
            const accessToken = localStorage.getItem("accessToken")

            const data = {
                title: text,
                description: description
            }

            await axios.post("http://localhost:8002/note/addNote",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )
            getAll()
            setText("")
            setDescription("")

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className='text-center text-3xl text-rose-800 m-10 font-semibold'>NotesPage</div>

            <div className='max-w-lg m-auto mb-8'>
                <input className='border p-2' value={text} type="text" placeholder='Add Title' onChange={(e) => setText(e.target.value)} />
                <input className='border p-2' value={description} type="text" placeholder='Add Description' onChange={(e) => setDescription(e.target.value)} />
                <button className='w-28 bg-rose-100 p-2' onClick={addNote}>Add</button>
            </div>

            {
                note.map((item) => (
                    <div key={item._id}>
                        <div className='bg-rose-50 rounded p-2 mt-3 max-w-lg m-auto justify-between flex gap-4'>
                            <p className='w-32'>{item.title}</p>
                            <p className='w-80'>{item.description}</p>
                            <button className='text-red-600'
                                onClick={() => {
                                    setDelModal(true)
                                    setNoteId(item._id)
                                }}><i className="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                ))
            }
            {delModal && <DeleteModal setDelModal={setDelModal} noteId={noteId} getAll={getAll} />}
        </>
    )
}


export default NotesPage