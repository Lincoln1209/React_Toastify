import { React, useState } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';

const Form = () => {

  const [task, setTask] = useState ("")

  const notify = () => toast.warn('Enter Your Task!', {
                          position: "top-right",
                          autoClose: 2000,
                          hideProgressBar: false,
                          closeOnClick: false,
                          pauseOnHover: true,
                          draggable: true,
                          progress: undefined,
                          theme: "dark",
                          transition: Bounce,
                        });

  const handleChange = (e) =>{
    setTask (e.target.value)
  }

  const handleSubmit = () =>{
    if (!task) {
      notify()
    }
  }


  return (
    <>
        <div className=''>
          <form className="max-w-sm mx-auto border-4 rounded-3xl px-25 py-15 mt-30 bg-black" onSubmit={handleSubmit}>
            <div className="mb-5">
              <ToastContainer
                  position="top-right"
                  autoClose={2000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick={false}
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="dark"
                  transition={Bounce}
              />
                <label htmlFor="email" className="block mb-2 text-xl font-medium text-gray-900 text-white pb-5">Enter Your Task</label>
                <input type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-10" placeholder="Enter Your Task Here" required onChange={handleChange}/>
            </div>
            <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    </>
    
  )
}

export default Form
