let users=[];
let filtered=[];
let page=1;
const perPage=4;

const grid=document.getElementById("grid");
const loader=document.getElementById("loader");
const error=document.getElementById("error");

/* FETCH */
async function fetchUsers(){
  try{
    loader.style.display="flex";
    const res=await fetch("https://jsonplaceholder.typicode.com/users");

    if(!res.ok) throw new Error("API error");

    users=await res.json();
    filtered=[...users];

    render();
  }catch(e){
    error.textContent="Failed to load API";
  }finally{
    loader.style.display="none";
  }
}

fetchUsers();

/* RENDER */
function render(){
  grid.innerHTML="";
  const start=(page-1)*perPage;
  const data=filtered.slice(start,start+perPage);

  data.forEach(u=>{
    grid.innerHTML+=`
      <div class="card">
        <h3>${u.name}</h3>
        <p>${u.email}</p>
        <p>${u.address.city}</p>
      </div>
    `;
  });

  document.getElementById("page").textContent=`Page ${page}`;
}

/* SEARCH */
search.oninput=()=>{
  const val=search.value.toLowerCase();
  filtered=users.filter(u=>u.name.toLowerCase().includes(val));
  page=1;
  render();
};

/* SORT */
sort.onchange=()=>{
  const val=sort.value;
  if(val==="name"){
    filtered.sort((a,b)=>a.name.localeCompare(b.name));
  }
  if(val==="city"){
    filtered.sort((a,b)=>a.address.city.localeCompare(b.address.city));
  }
  render();
};

/* PAGINATION */
function next(){
  if(page*perPage<filtered.length){
    page++;
    render();
  }
}

function prev(){
  if(page>1){
    page--;
    render();
  }
}
