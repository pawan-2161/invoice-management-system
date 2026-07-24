export default function LowStockProducts(){

const products=[

{

id:1,

name:"Dell Laptop",

stock:3,

},

{

id:2,

name:"Mouse",

stock:5,

},

];

return(

<div className="bg-white rounded-xl shadow-md p-5">

<h2 className="font-bold mb-4">

Low Stock Products

</h2>

{

products.map((item)=>(

<div

key={item.id}

className="flex justify-between py-3 border-b"

>

<span>

{item.name}

</span>

<span className="text-red-500">

{item.stock}

Left

</span>

</div>

))

}

</div>

)

}