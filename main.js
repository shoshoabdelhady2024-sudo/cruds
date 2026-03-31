let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discounts = document.getElementById('discounts');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mode='creat'
let tmp;


function getTotal(){
 if(price.value != ''){
   
    let result= +price.value+ +taxes.value+ +ads.value- +discounts.value
    total.innerHTML=result;
    total.style.background='#040';
 }
 else{
    total.style.background='red';
 }
}

let datapro;
if(localStorage.product !=null){
    datapro= JSON.parse(localStorage.product)
}
else{
    datapro=[];
    total.style.background='red'
};
submit.onclick=function(){
    let newpro= {
title:title.value.toLowerCase(),
price:price.value,
taxes:taxes.value,
ads:ads.value,
discounts:discounts.value,
total:total.innerHTML,
count:count.value,
category:category.value.toLowerCase(),
    };
    if(title.value!='' && price.value!='' && category.value!=''&&newpro.count<200){
        if(mode==='creat'){

if(newpro.count>1){
        for(let i=0; i<newpro.count;i++){
datapro.push(newpro)
        }
        
    }
    else{
        datapro.push(newpro)
    }
    
}

    else{
        datapro[tmp]=newpro;
       mode='creat';
       submit.innerHTML='creat';
       count.style.display='block';

       getTotal()
    
    }
    cleardata()
    }
    
    

localStorage.setItem('product',JSON.stringify(datapro));


showdata();
};

function cleardata(){
    title.value='';
    price.value='';
taxes.value='';
ads.value='';
discounts.value='';
total.innerHTML='';
count.value='';
category.value='';

}
function showdata(){
let table ='';
for(let i=0; i< datapro.length; i++){
table +=`
<tr>
    <td>${i+1}</td>
 <td>${datapro[i].title}</td>
 <td>${datapro[i].price}</td>
 <td>${datapro[i].taxes}</td>
 <td>${datapro[i].ads}</td>
 <td>${datapro[i].discounts}</td>
 <td>${datapro[i].total}</td>
 <td>${datapro[i].count}</td>
 <td>${datapro[i].category}</td>

<td><button  id="update" onclick="ubdatedata(${i})">update</button></td>
<td><button onclick="deletedata(${i})" id="delete">delete</button></td>
</tr>
`
};
document.getElementById('tbody').innerHTML=table;
//
   let btndelete = document.getElementById('deleteall')
if(datapro.length>0){
 btndelete.innerHTML=`<button onclick="deleteall()">deleteall(${datapro.length})</button>`
}
else{
btndelete.innerHTML=''
}
//
};
showdata();

function deletedata(i){

    datapro.splice(i,1);
    localStorage.product=JSON.stringify(datapro);
    showdata();
};

function deleteall(){
    localStorage.clear()
   datapro.splice(0)
 showdata();
};



function ubdatedata(i){
title.value=datapro[i].title;
price.value=datapro[i].price;
taxes.value=datapro[i].taxes;
ads.value=datapro[i].ads;
discounts.value=datapro[i].discounts;
category.value=datapro[i].category;
getTotal()
count.style.display='none';
submit.innerHTML='update';
mode='update';
tmp =i;
scroll({
    top:0,
    behavior:"smooth"
})
}

let searchmood ='title';

function getsearchmode(id){
    let search = document.getElementById('search');
if(id=='searchtitle'){
 searchmood ='title';
search.placeholder='search by title';
}
else{
 searchmood ='category';
 search.placeholder='search by category';
}

search.focus()
    search.value='';
    showdata()
}


function searchdata(value){

    let table ='';

  if(searchmood=='title'){
for(let i=0; i<datapro.length;i++){
    if(datapro[i].title.includes(value.toLowerCase())){


table +=`
<tr>
    <td>${i+1}</td>
 <td>${datapro[i].title}</td>
 <td>${datapro[i].price}</td>
 <td>${datapro[i].taxes}</td>
 <td>${datapro[i].ads}</td>
 <td>${datapro[i].discounts}</td>
 <td>${datapro[i].total}</td>
 <td>${datapro[i].count}</td>
 <td>${datapro[i].category}</td>

<td><button  id="update" onclick="ubdatedata(${i})">update</button></td>
<td><button onclick="deletedata(${i})" id="delete">delete</button></td>
</tr>
`
}

    }
}
  
  
  
  
  
  
  
  
  else{
for(let i=0; i<datapro.length;i++){
    if(datapro[i].category.includes(value.toLowerCase())){


table +=`
<tr>
    <td>${i+1}</td>
 <td>${datapro[i].title}</td>
 <td>${datapro[i].price}</td>
 <td>${datapro[i].taxes}</td>
 <td>${datapro[i].ads}</td>
 <td>${datapro[i].discounts}</td>
 <td>${datapro[i].total}</td>
 <td>${datapro[i].count}</td>
 <td>${datapro[i].category}</td>

<td><button  id="update" onclick="ubdatedata(${i})">update</button></td>
<td><button onclick="deletedata(${i})" id="delete">delete</button></td>
</tr>
`
}

    }
  };

document.getElementById('tbody').innerHTML=table;

}
