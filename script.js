let order = [];

let total = 0;

let invoiceNumber = 
Number(localStorage.getItem("invoiceNumber")) || 1;


let invoices = 
JSON.parse(localStorage.getItem("invoices")) || [];



// قائمة الأطعمة والأسعار

const menu = {

pizza:[

{name:"Pizza Thon Maxi",price:13000},
{name:"Pizza Thon Moyen",price:11000},
{name:"Makloub escalope",price:9000},
{name:"Makloub thon",price:9000},
{name:"Soufflé",price:6000},
{name:"Pizza Grombalian",price:18000},
{name:"Pizza Byanka",price:16000},
{name:"Pizza 4 Saisons",price:16000},
{name:"Pizza Fruits de Mer",price:20000},
{name:"Marguerite",price:10000},
{name:"Baguette escalope",price:11000},
{name:"Baguette thon ",price:11000},
{name:"suplement frites",price:3500},
{name:"suplement fromage",price:2000},

],



crepe:[

{name:"Crêpe Chocolat",price:5000},
{name:"Crêpe Chocolat Amande",price:8000},
{name:"Crêpe Chocolat Pistache",price:9000},
{name:"Crêpe Nutella",price:9000},
{name:"Crêpe Oreo",price:9000},
{name:"Crêpe Spéculoos",price:9000},
{name:"Crêpe Nutella Pistache",price:13000},
{name:"Crêpe Thon Fromage",price:7500},
{name:"Crêpe Spécial Salé",price:8000},
{name:"Crêpe  chocolat Fruits",price:1000},
{name:"Crêpe  nutella Fruits",price:14000},
{name:"Crêpe Fromage",price:5000},
{name:"Crêpe Thon",price:5000},
{name:"suplement fromage",price:2000}

],



drink:[

{name:"Express",price:2000},
{name:"Capucin",price:2500},
{name:"Café Crème",price:3000},
{name:"Express Spécial",price:3000},
{name:"Café Crème Spécial",price:4000},
{name:"Chocolat au Lait",price:2500},
{name:"Café au Lait",price:2500},
{name:"Thé",price:1500},
{name:"Thé Lipton",price:3500},
{name:"Thé aux Amandes",price:4500},
{name:"Thé aux Pignons",price:5500},
{name:"Avogado Café",price:4500},
{name:"Iced Coffee",price:5500},
{name:"Capuccino",price:5000},
{name:"Capuccino Spécial",price:6000},
{name:"Café Liégeois",price:6500},
{name:"Chocolat Liégeois",price:6500},
{name:"Chocolat Chaud",price:4500},
{name:"Café Glacé",price:5500},
{name:"Milkshake",price:7000},
{name:"Soda",price:2500},
{name:"Jwajem",price:10000},
{name:"Eau Minérale 0.5L",price:1000},
{name:"Eau Minérale 1.5L",price:2000},
{name:"Garci 1L",price:2000},
{name:"Coupe 2 Boules",price:5000},
{name:"Coupe Grombalia Land",price:75000},
{name:"Banana Split",price:9000},
{name:"Coupe Crème Chantilly",price:4500},
{name:"Gateau Grombalia Land",price:3000},
{name:"Cake",price:1500},
{name:"Mojito Grombalia Land",price:11000},
{name:"Citronnade",price:3000},
{name:"Citronnade Amandes",price:6000},
{name:"Jus d'Orange",price:3000},
{name:"Jus de Fraise",price:5000},
{name:"Cocktail Grombalia Land",price:6000},
{name:"Cocktail Hawaï",price:9000},
{name:"Cocktail Borabora",price:4500},
{name:"Cocktail Smoothie",price:5500},
{name:"Lait de Poule",price:7000},
{name:"Jus Kiwi",price:8000},
{name:"Jus Ananas",price:9000},
{name:"Mokhito",price:7000},
{name:"Salade de Fruits",price:10000},
{name:"Dtox (Citron + Menthe Fraîche)",price:4500}

],


chicha:[

{name:"Chicha pafume",price:5500},
{name:"Chicha glacee",price:8000},
{name:"Chicha jirak",price:5500  }

]

};


// عرض القسم

function showCategory(category){


document.getElementById("home").style.display="none";

document.getElementById("productsPage").style.display="block";


document.getElementById("categoryTitle").innerHTML=
category;


let box=document.getElementById("products");

box.innerHTML="";



menu[category].forEach(item=>{


let button=document.createElement("button");


button.className="food";


button.innerHTML=
item.name+" - "+item.price+" DT";



button.onclick=function(){

addProduct(item.name,item.price);

};



box.appendChild(button);



});


}




function backHome(){

document.getElementById("home").style.display="block";

document.getElementById("productsPage").style.display="none";

}
// إضافة منتج إلى الطلب

function addProduct(name,price){


order.push({

name:name,

price:price

});


total += price;


refreshOrder();


}




// تحديث قائمة الطلب

function refreshOrder(){


let list = document.getElementById("orderList");


list.innerHTML="";


order.forEach((item,index)=>{


let row=document.createElement("tr");



row.innerHTML=`

<td>${item.name}</td>

<td>${item.price} DT</td>

<td>
<button onclick="removeProduct(${index})">
❌
</button>
</td>

`;



list.appendChild(row);



});



document.getElementById("totalPrice").innerHTML =
total;


}




// حذف منتج من الطلب

function removeProduct(index){


total -= order[index].price;


order.splice(index,1);


refreshOrder();


}




// فتح صفحة الفواتير القديمة

function openHistory(){


document.getElementById("home").style.display="none";


document.getElementById("historyPage").style.display="block";


loadHistory();


}





// إغلاق صفحة الفواتير

function closeHistory(){


document.getElementById("historyPage").style.display="none";


document.getElementById("home").style.display="block";


}
// إنشاء وطباعة الفاتورة

document.getElementById("printBtn").onclick = function(){


if(order.length === 0){

alert("الطلب فارغ");

return;

}



// اختيار النادل

let waiter = document.getElementById("waiter").value;


let customWaiter =
document.getElementById("customWaiter").value;


if(customWaiter.trim() !== ""){

waiter = customWaiter;

}



// الملاحظات

let notes =
document.getElementById("notes").value;



let invoice = {


number: invoiceNumber,

waiter: waiter,

notes: notes,

items: [...order],

total: total,

date: new Date().toLocaleString()


};



// حفظ الفاتورة

invoices.push(invoice);


localStorage.setItem(
"invoices",
JSON.stringify(invoices)
);


localStorage.setItem(
"invoiceNumber",
invoiceNumber + 1
);



// إنشاء شكل الفاتورة

let invoiceHTML = `

<h2>Restaurant</h2>

<p>فاتورة رقم: ${invoice.number}</p>

<p>النادل: ${invoice.waiter}</p>

<p>${invoice.date}</p>

<hr>

`;



invoice.items.forEach(item=>{


invoiceHTML += `

<p>

${item.name}

...........

${item.price} DT

</p>

`;

});


invoiceHTML += `

<hr>

<h3>

المجموع : ${invoice.total} DT

</h3>


<p>

ملاحظات: ${invoice.notes}

</p>

`;



let printWindow =
window.open("","_blank");


printWindow.document.write(invoiceHTML);


printWindow.print();



// إعادة الطلب فارغ

order=[];

total=0;

refreshOrder();


invoiceNumber++;


};







// عرض الفواتير القديمة

function loadHistory(){


let box =
document.getElementById("history");


box.innerHTML="";



invoices.forEach((inv,index)=>{


let div=document.createElement("div");


div.className="facture";



div.innerHTML=`

<h3>فاتورة رقم ${inv.number}</h3>

<p>النادل: ${inv.waiter}</p>

<p>المجموع: ${inv.total} DT</p>

<p>${inv.date}</p>


<button onclick="deleteInvoice(${index})">

🗑 حذف

</button>

`;



box.appendChild(div);



});


}




// حذف فاتورة قديمة

function deleteInvoice(index){


if(confirm("هل تريد حذف الفاتورة؟")){


invoices.splice(index,1);



localStorage.setItem(

"invoices",

JSON.stringify(invoices)

);



loadHistory();


}

}
