import { useEffect, useState } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
function App() {
  const [books, setBooks] = useState(() => {
    const storeData = localStorage.getItem("books");
    return storeData ? JSON.parse(storeData) : [];
  })

  const [form, setForm] = useState({
    id: null,
    title: "",
    auther: "",
    price: "",
    image: ""
  })

  const [isEditing, SetIsEditing] = useState(null);

  const [searchVal, setSearchVal] = useState("")


  useEffect(() => { localStorage.setItem("books", JSON.stringify(books)) }, [books])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert("Image Is Big Size ")
      return
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result })
    }
    reader.readAsDataURL(file)

  }
  //Create And Update :
  const handleSubmit = (e) => {
    e.preventDefault()
    if (isEditing) {
      //update 
      setBooks(books.map((b) => b.id == form.id ? form : b))
      SetIsEditing(null)
    } else {
      // create
      setBooks([...books, { ...form, id: Date.now() }])
    }
    resetForm()
    SetIsEditing(null)
  }

  //reset Form 
  const resetForm = () => {
    setForm({
      id: null,
      title: "",
      auther: "",
      price: "",
      image: ""
    })
  }

  const RemoveLocalStorge = () => {
    if (!window.confirm(" Do You Want Delete All Books ??")) return
    localStorage.removeItem("books")
    setBooks([])
  }


  //Edit 
  const handleEdit = (book) => {
    setForm(book)
    SetIsEditing(true)
  }


  //Remove : 
  const handleRemove = (id) => {
    setBooks(books.filter((b) => b.id != id))
  }

  const handleSearch = (e) => {
    setSearchVal(e.target.value)
  }

  const handleView = searchVal ?
    books.filter((b) => b.title.toLowerCase().includes(searchVal.toLowerCase()) ||
                        b.auther.toLowerCase().includes(searchVal.toLowerCase())
    )
    :
    books


  return (
    <div className="container">
      <h2 className='text-center'> 📚 Book Store</h2>
      <div className="d-flex gap-2">
        <div className='w-75'><input type="text" placeholder='Search By Title' onChange={handleSearch} className='form-control' /></div>
        <div className='w-25'><button className='btn btn-danger' onClick={RemoveLocalStorge}>Clear All </button></div>
      </div>
      <h3>{isEditing ? "Update Book" : "Create Book "}</h3>

      <form onSubmit={handleSubmit} className='card shadow my-3 py-4 px-2' >
        <div className="row">
          <div className="col-md-3">
            <input type="text" className='form-control' name='title' onChange={handleChange} value={form.title} placeholder='Enter Book Name' required />
          </div>
          <div className="col-md-3">
            <input type="text" className='form-control' name='auther' onChange={handleChange} value={form.auther} placeholder='Enter Book Auther' required />
          </div>
          <div className="col-md-2">
            <input type="number" className='form-control' name='price' onChange={handleChange} value={form.price} placeholder='Enter Book Price' required />
          </div>
          <div className="col-md-2">
            <input type="file" className='form-control' name='image' onChange={handleImage} placeholder='Select Image' />
          </div>
          <div className="col-md-2">
            <button className='btn btn-info px-5'>{isEditing ? " Update " : " Add Book "}</button>
          </div>

        </div>
      </form>


      <div className="row">
        {handleView.length == 0 && <h3 className='text-center mt-5'>Not Found Books</h3>}

        {
          handleView.map((book) =>
            <div className="col-md-3" key={book.id} >
              <div className="card">
                {book.image && <img src={book.image} className='card-img-top' alt="" height={"200"} />}
                <div className="card-body text-center">
                  <h3 className='my-3'>{book.title}</h3>
                  <div className="d-flex justify-content-around">
                    <small>Auther : {book.auther}</small>
                    <small>Price :{book.price}$</small>
                  </div>
                  <div className="d-flex justify-content-center gap-1 mt-4">
                    <button className='btn btn-danger' onClick={() => handleRemove(book.id)}>Delete</button>
                    <button className='btn btn-dark' onClick={() => handleEdit(book)}>Edit</button>
                  </div>

                </div>
              </div>
            </div>


          )

        }

      </div>


    </div >
  )
}

export default App
