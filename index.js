let books=[
{title:"Lineer Cebir",price:200,condition:"İyi"},
{title:"Fizik 101",price:150,condition:"Kullanılmış"},
{title:"Calculus II",price:180,condition:"İyi"},
{title:"Kimya",price:120,condition:"Kullanılmış"},
{title:"Algoritmalar",price:220,condition:"Yeni"},
{title:"Veritabanı Sistemleri",price:190,condition:"İyi"},
{title:"İşletim Sistemleri",price:210,condition:"İyi"},
{title:"Bilgisayar Ağları",price:175,condition:"Kullanılmış"}
]

let editIndex=null
let page=1
let perPage=3

function render(){

let list=document.getElementById("list")
list.innerHTML=""

let search=document.getElementById("search").value.toLowerCase()

let filtered=books.filter(b=>b.title.toLowerCase().includes(search))

let start=(page-1)*perPage
let paged=filtered.slice(start,start+perPage)

paged.forEach((book,i)=>{

let index=start+i

list.innerHTML+=`
<div class="card">
<h3>${book.title}</h3>
<div class="price">${book.price} TL</div>
<div class="condition">${book.condition}</div>

<div class="actions">
<button class="edit" onclick="editBook(${index})">Düzenle</button>
<button class="delete" onclick="deleteBook(${index})">Sil</button>
</div>

</div>
`

})

document.getElementById("page").innerText="Sayfa "+page

}

function openForm(){

editIndex=null

document.getElementById("title").value=""
document.getElementById("price").value=""
document.getElementById("condition").value=""

modal.style.display="flex"

}

function saveBook(){

let title=document.getElementById("title").value
let price=document.getElementById("price").value
let condition=document.getElementById("condition").value

if(title==""||price==""){

alert("Lütfen gerekli alanları doldurun")

return
}

let book={title,price,condition}

if(editIndex===null){

books.push(book)

}else{

books[editIndex]=book

}

modal.style.display="none"

render()

}

function editBook(i){

editIndex=i

let b=books[i]

title.value=b.title
price.value=b.price
condition.value=b.condition

modal.style.display="flex"

}

function deleteBook(i){

if(confirm("Bu kitabı silmek istiyor musunuz?")){

books.splice(i,1)

render()

}

}

function nextPage(){

page++
render()

}

function prevPage(){

if(page>1) page--

render()

}

search.oninput=()=>{

page=1
render()

}

render()