const icon = document.querySelector("#icon")
// const icon2 = document.querySelector("#icon2")
const menu = document.querySelector("#menu")
const btnCreate = document.querySelector("#btnCreate")
const model = document.querySelector("#model")
const cancel = document.querySelector("#cancel")




// icon.addEventListener("click", () => {
//     menu.style.display = "block"
//     icon.style.display = "none"
//     icon2.style.display = "block"
// })

// icon2.addEventListener("click", () => {
//     menu.style.display = "none"
//     icon.style.display = "block"
//     icon2.style.display = "none"
// })

icon.addEventListener("click", () => {
    menu.classList.toggle("hidden")
})


btnCreate.addEventListener("click", () => {
    model.style.display = "block"
})
cancel.addEventListener("click", () => {
    model.style.display = "none"
})


// form inputs
const form = document.querySelector("form")
const inputs = document.querySelectorAll("input")
const errors = document.querySelectorAll("p")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const title = inputs[0].value
    const desc = inputs[1].value
    const category = inputs[2].value
    const price = inputs[3].value
    const image = inputs[4].files[0]


    // valadition
    if (!title) {
        // alert("title is required")
        errors[0].style.display = "block"
        errors[0].innerHTML = "title is required"
        inputs[0].style.border = "2px solid red"
        return
    } else {
        errors[0].style.display = "none"
        inputs[0].style.border = "none"
    }

    if (!desc || !category || !image) {
        errors[1].style.display = "block"
        errors[1].innerHTML = "title is required"
        inputs[1].style.border = "2px solid red"
        errors[2].style.display = "block"
        errors[2].innerHTML = "title is required"
        inputs[2].style.border = "2px solid red"
        errors[4].style.display = "block"
        errors[4].innerHTML = "title is required"
        inputs[4].style.border = "2px solid red"
        return
    } else {
        errors[1].style.display = "none"
        inputs[1].style.border = "none"
        errors[2].style.display = "none"
        inputs[2].style.border = "none"
        errors[4].style.display = "none"
        inputs[4].style.border = "none"
    }

    if (price < 1) {
        errors[3].style.display = "block"
        errors[3].innerHTML = "number must bes greather 0"
        inputs[3].style.border = "2px solid red"
        return
    }
    else {
        errors[3].style.display = "none"
        inputs[3].style.border = "none"
    }


    // file reader
    const readImage = new FileReader()
    readImage.onload = (e) => {
        const newImage = e.target.result

        // localstorage

        const book = {
            id: Date.now(),
            title,
            desc,
            category,
            price,
            image: newImage
        }
        alert("succes register ✅")

        const newData = JSON.parse(localStorage.getItem("bookData")) || []

        newData.push(book)

        localStorage.setItem("bookData", JSON.stringify(newData))

        // reset form
        form.reset()
        // model hidden
        model.style.display = "none"
        // display new data
        displayProdcut()
    }
    readImage.readAsDataURL(image)
})

// product elemet 
const product = document.querySelector("#product")
const searchInput = document.querySelector('input[placeholder="Search product..."]')
const selectedCategory = document.querySelectorAll('input[name="filter"]')

const displayProdcut = (filterSearch = "", filterCategory = "") => {
    const data = JSON.parse(localStorage.getItem("bookData")) || []

    const filterBook = data.filter((book) => {
        const matchSearch = book.title.toLowerCase().includes(filterSearch.toLowerCase())
        const matchesCategory = filterCategory === "" ? true : book.category === filterCategory
        return matchSearch && matchesCategory
    })

    if(filterBook.length === 0){
        product.innerHTML = `<p class="text-xl text-gray-500 col-span-3 text-center ">No Book Available 📚</p>`
        return;
    }

    product.innerHTML = filterBook.map((item) => {
        return ` <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src=${item.image}
                    alt="Book One" class="w-full h-64 object-cover">
                <div class="p-6">
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">${item.title}</h2>
                    <p class="text-gray-600 mb-2">${item.desc}</p>
                    <p class="text-blue-600 font-medium mb-4">${item.category}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-3xl font-bold text-blue-600">$${item.price}</span>
                        <button onclick="deleteBook(${item.id})"
                            class="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors">
                            Delete
                        </button>
                    </div>
                </div>
            </div>`
    })
        .join("")

}

const deleteBook = (rm_id) => {
    let removeBook = JSON.parse(localStorage.getItem("bookData")) || []

    removeBook = removeBook.filter((e) => e.id !== rm_id)
    localStorage.setItem("bookData", JSON.stringify(removeBook))
    displayProdcut()
}


searchInput.addEventListener("input", () => {
    const text = searchInput.value.trim()
    const selected = document.querySelector('input[name="filter"]:checked').value
    displayProdcut(text, selected)
})

selectedCategory.forEach((radio) => {
    radio.addEventListener("change", () => {
        const text = searchInput.value.trim()
        const selected = document.querySelector('input[name="filter"]:checked').value
        displayProdcut(text, selected)
    })
})


displayProdcut()

